import { expect } from 'playwright/test';
import { Conversation } from '../../types/objects';

export class ValidationService {
  constructor() {
    this.validateTranscript = this.validateTranscript.bind(this);
    this.validateQuestion = this.validateQuestion.bind(this);
    this.validateConversation = this.validateConversation.bind(this);
    this.validateConversationsForOrganization =
      this.validateConversationsForOrganization.bind(this);
  }

  validateTranscript(transcripts: Conversation[]): void {
    transcripts.forEach((transcript) => {
      expect(transcript.start).toBeDefined();
      expect(transcript.end).toBeDefined();
      expect(transcript.text).toBeDefined();
    });
  }

  validateQuestion(question: Conversation): void {
    expect(question.id).toBeDefined();
    expect(question.question).toBeDefined();
    expect(Array.isArray(question.transcripts)).toBe(true);
    if (question.transcripts.length > 0) {
      this.validateTranscript(question.transcripts);
    }
  }

  validateConversation(conversation: Conversation): void {
    expect(conversation.id).toBeDefined();
    expect(conversation.creatorName).toBeDefined();
    expect(conversation.creatorBiography).toBeDefined();
    expect(conversation.profileImageUrl).toBeDefined();
    expect(conversation.topic).toBeDefined();

    expect(Array.isArray(conversation.questions)).toBe(true);
    if (conversation.questions.length > 0) {
      conversation.questions.forEach((question: any) => this.validateQuestion(question));
    }
  }

  validateConversationsForOrganization(
    conversations: Conversation[],
    expectedIds: Set<string>
  ): void {
    expect(Array.isArray(conversations)).toBe(true);

    const normalizedExpectedIds = new Set([...expectedIds].map((id) => id.toLowerCase()));

    conversations.forEach((conversation) => {
      expect(normalizedExpectedIds.has(conversation.id.toLowerCase())).toBe(true);
    });
  }

  validateSortOrder(conversations: Conversation[], sort: string): void {
    const [field, orderStr] = sort.split(':');
    const order = orderStr === 'desc' ? 'desc' : 'asc';

    const compareValues = (a: any, b: any) => {
      if (field === 'creationDate' || field === 'editDate') {
        const dateA = new Date(a);
        const dateB = new Date(b);
        return dateA.getTime() - dateB.getTime();
      }

      if (typeof a === 'string' && typeof b === 'string') {
        return a.localeCompare(b, undefined, { sensitivity: 'base' });
      }
      if (a < b) return -1;
      if (a > b) return 1;
      return 0;
    };

    for (let i = 0; i < conversations.length - 1; i++) {
      const currentValue = conversations[i][field as keyof Conversation];
      const nextValue = conversations[i + 1][field as keyof Conversation];
      const comparisonResult = compareValues(currentValue, nextValue);

      if (order === 'asc') {
        expect(comparisonResult).toBeLessThanOrEqual(0);
      } else {
        expect(comparisonResult).toBeGreaterThanOrEqual(0);
      }
    }
  }

  validateNoDuplicateTags(topics: { id: number; name: string }[]): void {
    const seenNames = new Set<string>();
    
    for (const topic of topics) {

      const normalizedName = topic.name.trim().toLowerCase();
      
      if (seenNames.has(normalizedName)) {
        throw new Error(`Duplicate topic tag found: "${topic.name}"`);
      }
      seenNames.add(normalizedName);
    }
  }
}
