export interface Publication {
  title: string;
  authors: string;
  venue: string;
  venueType: "journal" | "conference";
  status: string;
  indexing?: string;
  link?: string;
}

export const publications: Publication[] = [
  {
    title: "Generative AI as a Task Interlocutor: Effects of AI Interactional Roles on Collaborative Task Performance and L2 Learning",
    authors: "YouJin Kim, Sak Lee, and Junbo Koh",
    venue: "System",
    venueType: "journal",
    status: "In progress",
  },
  {
    title: "Generative AI as a Task Interlocutor in Task-Based Language Learning: Interactional Roles, Corrective Feedback, and L2 Development",
    authors: "YouJin Kim, Sak Lee, and Junbo Koh",
    venue: "Modern Language Journal",
    venueType: "journal",
    status: "In progress",
  },
  {
    title: "Effects of AI Interactional Roles on Collaborative Task Performance and L2 Learning among Young Learners",
    authors: "YouJin Kim, Sak Lee, and Junbo Koh",
    venue: "AAAL 2027: American Association for Applied Linguistics",
    venueType: "conference",
    status: "Accepted",
    link: "https://www.aaal.org/2027-conference",
  },
  {
    title: "GenAI and Peer Interlocutors in Oral Task-Based Language Learning: Task Outcomes and L2 Development",
    authors: "YouJin Kim, Sak Lee, and Junbo Koh",
    venue: "Target conference: TBLT 2027",
    venueType: "conference",
    status: "In progress",
  },
  {
    title: "Linguistic Alignment and L2 Development of Young EFL Learners: Comparing interactions with Human-Peer and GenAI-Peer",
    authors: "YouJin Kim, Sak Lee, and Junbo Koh",
    venue: "Target conference: EuroSLA 2027",
    venueType: "conference",
    status: "In progress",
  },
];
