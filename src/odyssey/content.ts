export const milestones = [
  [
    "2019",
    "First Light",
    "We founded the Space Club at Jorhat Engineering College to bring together students who were curious about space. We organised stargazing sessions and events, and published regular newsletters.",
  ],
  [
    "2019–2022",
    "Finding Our Orbit",
    "The club gradually found a place on campus. Through observations and student writing, we made astronomy more accessible and encouraged more students to ask questions.",
  ],
  [
    "2022",
    "The Quiet Years",
    "As active membership declined, club activities came to a halt in 2022.",
  ],
  [
    "2024",
    "Reignition",
    "Students brought the club back to life. We resumed events and stargazing, visited a planetarium and revived the newsletter as a place to share discoveries.",
  ],
  [
    "2025",
    "Expanding Horizons",
    "We celebrated Space Day with a quiz and continued our stargazing sessions. A science exhibition and astronomy activities at Technovus, the college’s annual technical festival, brought our work to a wider audience.",
  ],
  [
    "2026",
    "Beyond Observation",
    "We began with a Space Day quiz, followed by an introductory workshop on rocket design and simulation using OpenRocket. Regular stargazing continued as we worked to revive and reissue the newsletter.",
  ],
  [
    "Future",
    "The Unwritten Universe",
    "We hope to give more students the opportunity to question, experiment, observe and look beyond the boundaries of our world.",
  ],
];
export const sessions = [
  {
    label: "2026–27",
    leaders: ["Hrimaanjay Chakrabarty", "Chumtila A Sangtam", "Dipshikha Rai"],
    advisors: [
      "Bhaswat Sundar Das",
      "Dikshita Kashyap",
      "Doly Barman",
      "Priti Rani Basumatary",
      "Rahul Chetry",
      "Ritu Raj Bora",
      "Sandeep Roy",
      "Shobhitya Raj Borah",
      "Upasana Sharma",
    ],
    departments: [
      {
        name: "Management",
        heads: ["Orin Kashyap", "Priya Swargiary"],
        coordinators: [
          "Mustak Ahmed",
          "Akashi Sharma",
          "Sampriti Paul",
          "Aishwarya Bora",
          "Syeda Tanzeera Tasnim",
          "Debartha Kataki",
          "Nishita Deka",
          "Prity Rekha Das",
          "Ripanshi Kumari",
        ],
      },
      {
        name: "Design",
        heads: ["Pragya Mili", "Chumtila A Sangtam"],
        coordinators: [
          "Rihan Patgiri",
          "Kartikayan Kashyap",
          "Ayan Hazari",
          "Salman Hayder",
        ],
      },
      {
        name: "Social Media",
        heads: ["Arpita Priyam Saikia", "Anubhuti Changmai"],
        coordinators: ["Suppiriya Deori", "Miralin Tokbipi"],
      },
      {
        name: "Public Relations (PR)",
        heads: ["Ananya Borah", "Riya Saikia"],
        coordinators: [
          "Nishita Gogoi",
          "Dhrubakshee Das",
          "Jishnu Raj Deka",
          "Sampriti Paul",
        ],
      },
      {
        name: "Technical",
        heads: ["Dipankar Dutta", "Bornali Tasha"],
        coordinators: [
          "Ankit Pachani",
          "Shreya Bhuyan",
          "Priyangshu Das",
          "Aryan Kashyap",
        ],
      },
      {
        name: "Content",
        heads: ["Khamcheng Mohan", "Prabal Hazarika"],
        coordinators: ["Ankur Bikash Sarmah", "Gayatri Devi", "Kaustav Deka"],
      },
      {
        name: "Astronomy",
        heads: ["Harshita Gogoi", "Dipshikha Rai"],
        coordinators: ["Bismita Saikia", "Pratysha Gogoi", "Farmin Sultana"],
      },
      {
        name: "Telescope",
        heads: [
          "Sandeep Roy",
          "Rituraj Bora",
          "Prabal Hazarika",
          "Hrimaanjay Chakrabarty",
        ],
        coordinators: ["Kaustav Deka", "Rihan Patgiri"],
      },
      {
        name: "Newsletter",
        heads: ["Harshita Gogoi", "Bornali Tasha", "Hrimaanjay Chakrabarty"],
        coordinators: ["Salman Hayder", "Bhaswati Deka", "Ritrika Jyoti Deka"],
      },
    ],
  },
];
export const email = "antarikhya@jec.ac.in";
export const enquire = (subject: string) =>
  "mailto:" + email + "?subject=" + encodeURIComponent(subject);
export const issues: { title: string; date: string; file: string }[] = [];
