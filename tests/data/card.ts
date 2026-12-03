// Card: khung du lieu the thanh toan (chi khai bao truong)
export class Card {
  nameOnCard!: string;
  number!: string;
  cvc!: string;
  expiryMonth!: string;
  expiryYear!: string;
}

// createTestCard: du lieu the gia de test (site demo khong kiem tra the that)
export function createTestCard(): Card {
  const card = new Card();
  card.nameOnCard = 'QA Learner';
  card.number = '4111111111111111';
  card.cvc = '123';
  card.expiryMonth = '12';
  card.expiryYear = '2030';
  return card;
}
