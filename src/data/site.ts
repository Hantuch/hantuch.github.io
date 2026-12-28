export interface AvatarTier {
  name: string;
  weight: number;
  initial?: boolean;
  images: string[];
}

export const SITE = {
  name: 'Hanif Rachmadani Siswanto',
  shortName: 'Hanif R. Siswanto',
  domain: 'hanif.siswanto.net',
  title: 'Hanif R. Siswanto',
  description:
    'Engineer & Master Student @ UNSW GSBME. Interests: neural decoding, neuromodulation, bionics, and accelerating human learning.',
  avatar: '/images/avatars/opera-night.jpg',
  avatarTiers: [
    {
      name: 'safe',
      weight: 80,
      initial: true,
      images: [
        '/images/avatars/opera-night.jpg',
        '/images/avatars/library.jpg',
        '/images/avatars/classic.jpg',
      ],
    },
    {
      name: 'cheeky',
      weight: 18,
      images: [
        '/images/avatars/blue-mountains.jpg',
        '/images/avatars/coastal.jpg',
        '/images/avatars/opera-blazer.jpg',
      ],
    },
    {
      name: 'rare',
      weight: 2,
      images: [
        '/images/avatars/cake.jpg',
      ],
    },
  ] as AvatarTier[],
  cvPath: '/cv.pdf',
  links: {
    unswEmail: 'h.rachmadani@student.unsw.edu.au',
    personalEmail: 'hanif.rsiswanto@gmail.com',
    github: 'https://github.com/hantuch',
    linkedin: 'https://www.linkedin.com/in/hanif-rachmadani/',
    x: 'https://x.com/hanif777',
  },
};

export interface Publication {
  year: number;
  type: 'Poster' | 'Thesis' | 'Paper' | 'Preprint';
  title: string;
  authors: string;
  venue: string;
  note?: string;
  url?: string;
}

export const PUBLICATIONS: Publication[] = [
  {
    year: 2021,
    type: 'Thesis',
    title: 'Design of Wireless ESP-32-Based Processing Board for EMG Signal Analysis',
    authors: 'Rachmadani, H.',
    venue: 'Bachelor of Engineering Thesis, Department of Electrical Engineering (Biomedical), University of Indonesia',
    note: 'Hardware design, embedded firmware, and wireless surface EMG acquisition.',
  },
  {
    year: 2019,
    type: 'Poster',
    title:
      'Effects of Different Stimulation Levels on Functional Connectivity of Primary & Secondary Auditory Field in Hearing and Deaf Cats',
    authors: 'Rachmadani, H., Yusuf, P. A., Kral, A.',
    venue: '4th International Conference and Exhibition on IMERI (ICE on IMERI), Jakarta, Indonesia (Nov 2019)',
    note: 'iEEG signal preprocessing and functional connectivity analysis.',
  },
];
