import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { IssueStatus } from '../dto/create-issue.dto';

@Entity()
export class Issue {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({
    type: 'text',
    default: IssueStatus.Open,
  })
  status: IssueStatus;
}
