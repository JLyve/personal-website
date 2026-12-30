interface PageMetadata {
  title: string;
  description: string;
  shareTitle: string;
  image: string;
  type?: 'article';
}

export const pageMetadata: Partial<Record<string, PageMetadata>> = {
  '/': {
    title: 'Not Entirely Unrelated | Jason Lyvers',
    description: 'Jason Lyvers collects notes on marketing, books, and the ideas that send him down rabbit holes.',
    shareTitle: 'Not Entirely Unrelated',
    image: 'home.png',
  },
  '/blog/': {
    title: 'Notes | Not Entirely Unrelated',
    description: 'Observations, experiments, and longer notes on marketing, websites, and how useful information gets made.',
    shareTitle: 'Ideas worth returning to.',
    image: 'notes.png',
  },
  '/reading/': {
    title: 'Reading | Not Entirely Unrelated',
    description: 'Annotations and essays on what sticks after reading, including a reflection on Paulo Coelho’s The Alchemist.',
    shareTitle: 'Reading',
    image: 'reading.png',
  },
  '/about/': {
    title: 'About Jason Lyvers | Not Entirely Unrelated',
    description: 'Jason Lyvers is a digital marketing strategist who cares about getting the facts right and making useful information easier to find.',
    shareTitle: 'About Jason Lyvers',
    image: 'about.png',
  },
  '/reading/you-can-always-come-home/': {
    title: 'You Can Always Come Home | Jason Lyvers',
    description: 'After reading Paulo Coelho’s The Alchemist twice, Jason Lyvers gave his copy to his daughter. This is what he hoped she’d take from it.',
    shareTitle: 'You Can Always Come Home',
    image: 'you-can-always-come-home.png',
    type: 'article',
  },
  '/blog/making-difficult-information-easier-to-use/': {
    title: 'Making Difficult Information Easier to Use | Jason Lyvers',
    description: 'How I built Magnolia Cremations’ content process by combining AI-assisted research, professional review, and attention to what grieving readers need.',
    shareTitle: 'Making Difficult Information Easier to Use',
    image: 'making-difficult-information-easier-to-use.png',
    type: 'article',
  },
  '/blog/what-is-worth-cultivating/': {
    title: 'What Is Worth Cultivating? | Jason Lyvers',
    description: 'What happens to creativity, judgment, relationships, and personal growth when AI makes it easier to turn our ideas into tangible things?',
    shareTitle: 'What Is Worth Cultivating?',
    image: 'what-is-worth-cultivating.png',
    type: 'article',
  },
};
