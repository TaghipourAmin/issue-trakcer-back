import { IsString, IsEnum } from 'class-validator';

export enum IssueStatus {
  Open = 'open',
  Closed = 'closed',
}

export class CreateIssueDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly description: string;

  @IsEnum(IssueStatus)
  readonly status: IssueStatus;
}
