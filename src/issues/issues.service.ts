import { Injectable, NotFoundException } from '@nestjs/common';
import { Issue } from './entities/issue.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';

@Injectable()
export class IssuesService {
  constructor(
    @InjectRepository(Issue)
    private readonly issueRepository: Repository<Issue>,
  ) {}

  findAll() {
    return this.issueRepository.find();
  }

  async findOne(id: string) {
    const issue = await this.issueRepository.findOneBy({ id: +id });
    if (!issue) {
      throw new NotFoundException(`Issue #${id} not founded`);
    }
    return issue;
  }

  create(createIssueDto: CreateIssueDto): any {
    const issue = this.issueRepository.create(createIssueDto);
    return this.issueRepository.save(issue);
  }

  async update(id: string, updateIssueDto: UpdateIssueDto) {
    const issue = await this.issueRepository.preload({
      id: +id,
      ...updateIssueDto,
    });
    if (!issue) {
      throw new NotFoundException(`Issue #${id} not founded`);
    }
    return this.issueRepository.save(issue);
  }

  async delete(id: string) {
    const issue = await this.findOne(id);
    return this.issueRepository.remove(issue);
  }
}
