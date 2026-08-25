import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { sign } from 'jsonwebtoken';
import { Repository } from 'typeorm';
import { Membership } from '../tickets/membership.entity';
import { Organization } from '../tickets/organization.entity';
import { User } from '../users/user.entity';

type RegisterInput = { email: string; password: string; fullName: string; organizationName: string };
@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private readonly users: Repository<User>, @InjectRepository(Organization) private readonly organizations: Repository<Organization>, @InjectRepository(Membership) private readonly memberships: Repository<Membership>) {}
  async register(input: RegisterInput) {
    const email = input.email.trim().toLowerCase();
    if (await this.users.exists({ where: { email } })) throw new ConflictException('An account with this email already exists.');
    const user = await this.users.save(this.users.create({ email, fullName: input.fullName.trim(), passwordHash: await bcrypt.hash(input.password, 12) }));
    const organization = await this.organizations.save(this.organizations.create({ name: input.organizationName.trim(), slug: await this.uniqueSlug(input.organizationName) }));
    await this.memberships.save(this.memberships.create({ userId: user.id, organizationId: organization.id, role: 'admin' }));
    return this.session(user, [{ id: organization.id, name: organization.name, slug: organization.slug!, role: 'admin' }]);
  }
  async login(emailInput: string, password: string) {
    const user = await this.users.findOne({ where: { email: emailInput.trim().toLowerCase() }, select: { id: true, email: true, fullName: true, passwordHash: true, createdAt: true } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new UnauthorizedException('Incorrect email or password.');
    return this.session(user, await this.organizationsFor(user.id));
  }
  async me(userId: string) { const user = await this.users.findOneByOrFail({ id: userId }); return { user: { id: user.id, email: user.email, fullName: user.fullName }, organizations: await this.organizationsFor(user.id) }; }
  private async organizationsFor(userId: string) { const memberships = await this.memberships.findBy({ userId }); const organizations = await this.organizations.findByIds(memberships.map((item) => item.organizationId)); return Promise.all(memberships.map(async (membership) => { let organization = organizations.find((item) => item.id === membership.organizationId)!; if (!organization.slug) organization = await this.organizations.save({ ...organization, slug: await this.uniqueSlug(organization.name) }); return { id: organization.id, name: organization.name, slug: organization.slug, role: membership.role }; })); }
  private async uniqueSlug(name: string) { const base = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 110) || 'support'; let slug = base; let count = 2; while (await this.organizations.exists({ where: { slug } })) slug = `${base}-${count++}`; return slug; }
  private session(user: User, organizations: { id: string; name: string; slug?: string; role: string }[]) { return { token: sign({ id: user.id, email: user.email }, process.env.JWT_SECRET ?? 'local-development-secret', { expiresIn: '7d' }), user: { id: user.id, email: user.email, fullName: user.fullName }, organizations }; }
}
