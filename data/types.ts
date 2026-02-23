export type Speaker = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imagePosition?: string;
};

export type Module = {
  slug: string;
  title: string;
  dates: string;
  speakerId: string;
  summary: string;
};
