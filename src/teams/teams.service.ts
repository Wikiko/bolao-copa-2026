import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type TeamInput = {
  name: string;
  flagUrl: string;
};

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async listTeams() {
    return this.prisma.team.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async createTeam(input: TeamInput) {
    const data = this.validateTeamInput(input);

    return this.prisma.team.create({ data });
  }

  async updateTeam(id: string, input: TeamInput) {
    const data = this.validateTeamInput(input);

    return this.prisma.team.update({
      where: { id },
      data,
    });
  }

  private validateTeamInput(input: TeamInput): TeamInput {
    const name = input.name?.trim();
    const flagUrl = input.flagUrl?.trim();

    if (!name) {
      throw new Error('Nome do time e obrigatorio.');
    }

    if (!flagUrl) {
      throw new Error('Bandeira do time e obrigatoria.');
    }

    return { name, flagUrl };
  }
}
