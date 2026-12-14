/* V2.2: selected recognizable celebrities only; stable IDs retained for existing photos. */
(function(root){
const people=[
  {
    "id": "1-1",
    "name": "Vijay",
    "aliases": "Thalapathy",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-2",
    "name": "Rajinikanth",
    "aliases": "Superstar Thalaivar",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-3",
    "name": "Ajith Kumar",
    "aliases": "Thala AK",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-4",
    "name": "Kamal Haasan",
    "aliases": "Ulaganayagan Kamal Hassan",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-5",
    "name": "Suriya",
    "aliases": "Surya",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-6",
    "name": "Dhanush",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-7",
    "name": "Vikram",
    "aliases": "Chiyaan",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-8",
    "name": "Sivakarthikeyan",
    "aliases": "SK",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-9",
    "name": "Karthi",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-10",
    "name": "Vijay Sethupathi",
    "aliases": "VJS Makkal Selvan",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-11",
    "name": "Nayanthara",
    "aliases": "Lady Superstar",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-12",
    "name": "Trisha Krishnan",
    "aliases": "Trisha",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-13",
    "name": "Samantha Ruth Prabhu",
    "aliases": "Samantha",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-14",
    "name": "Vadivelu",
    "aliases": "Vaigai Puyal",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-15",
    "name": "Santhanam",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-16",
    "name": "Vivek",
    "aliases": "Chinna Kalaivanar",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-17",
    "name": "Yogi Babu",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-18",
    "name": "Simbu",
    "aliases": "STR Silambarasan",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-49",
    "name": "Keerthy Suresh",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-50",
    "name": "Sai Pallavi",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-51",
    "name": "Jyothika",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-52",
    "name": "Tamannaah Bhatia",
    "aliases": "Tamanna",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-101",
    "name": "M. G. Ramachandran",
    "aliases": "MGR",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-102",
    "name": "Sivaji Ganesan",
    "aliases": "Nadigar Thilagam",
    "category": "Tamil cinema",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "1-21",
    "name": "Prabhu Deva",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-22",
    "name": "Arjun Sarja",
    "aliases": "Action King",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-23",
    "name": "Prakash Raj",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-24",
    "name": "Vijayakanth",
    "aliases": "Captain",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-25",
    "name": "R. Madhavan",
    "aliases": "Maddy",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-26",
    "name": "Jayam Ravi",
    "aliases": "Ravi Mohan",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-27",
    "name": "Arya",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-28",
    "name": "Jiiva",
    "aliases": "Jeeva",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-29",
    "name": "Vishal",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-33",
    "name": "Sathyaraj",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-36",
    "name": "Goundamani",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-37",
    "name": "Senthil",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-38",
    "name": "Soori",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-40",
    "name": "S. J. Suryah",
    "aliases": "SJ Surya",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-53",
    "name": "Kajal Aggarwal",
    "aliases": "Kajal",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-54",
    "name": "Hansika Motwani",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-55",
    "name": "Shruti Haasan",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-56",
    "name": "Asin Thottumkal",
    "aliases": "Asin",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-62",
    "name": "Ramya Krishnan",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-63",
    "name": "Simran",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-64",
    "name": "Meena",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-106",
    "name": "Kovai Sarala",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-31",
    "name": "Siddharth",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-34",
    "name": "Prabhu",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "1-30",
    "name": "Sasikumar",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-32",
    "name": "R. Sarathkumar",
    "aliases": "Sarath Kumar",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-39",
    "name": "Karunas",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-57",
    "name": "Andrea Jeremiah",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-58",
    "name": "Aishwarya Rajesh",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-61",
    "name": "Radhika Sarathkumar",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-72",
    "name": "K. Bhagyaraj",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-73",
    "name": "Parthiban",
    "aliases": "R Parthiepan",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-88",
    "name": "Samuthirakani",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-89",
    "name": "Bobby Simha",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-103",
    "name": "Gemini Ganesan",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-105",
    "name": "Manorama",
    "aliases": "Aachi",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-107",
    "name": "T. R. Rajendar",
    "aliases": "TR",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-66",
    "name": "Khushbu Sundar",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-68",
    "name": "Sneha",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-67",
    "name": "Devayani",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-75",
    "name": "Nassar",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-69",
    "name": "Laila",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-65",
    "name": "Roja",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "1-35",
    "name": "K. S. Ravikumar",
    "aliases": "",
    "category": "Tamil cinema",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-1",
    "name": "Robert Downey Jr.",
    "aliases": "RDJ Iron Man Robert Downey Junior",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-2",
    "name": "Tom Cruise",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-3",
    "name": "Dwayne Johnson",
    "aliases": "The Rock",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-4",
    "name": "Leonardo DiCaprio",
    "aliases": "Leo",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-6",
    "name": "Johnny Depp",
    "aliases": "Jack Sparrow",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-7",
    "name": "Jackie Chan",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-8",
    "name": "Will Smith",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-9",
    "name": "Keanu Reeves",
    "aliases": "John Wick",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-10",
    "name": "Chris Evans",
    "aliases": "Captain America",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-11",
    "name": "Chris Hemsworth",
    "aliases": "Thor",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-13",
    "name": "Tom Holland",
    "aliases": "Spider Man Spiderman",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-16",
    "name": "Arnold Schwarzenegger",
    "aliases": "Terminator",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-17",
    "name": "Sylvester Stallone",
    "aliases": "Rocky Rambo",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-19",
    "name": "Jason Statham",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-14",
    "name": "Ryan Reynolds",
    "aliases": "Deadpool",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-15",
    "name": "Hugh Jackman",
    "aliases": "Wolverine",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-12",
    "name": "Scarlett Johansson",
    "aliases": "Black Widow",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-18",
    "name": "Vin Diesel",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-5",
    "name": "Brad Pitt",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-21",
    "name": "Emma Watson",
    "aliases": "",
    "category": "Hollywood",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "2-20",
    "name": "Angelina Jolie",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-23",
    "name": "Daniel Radcliffe",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-24",
    "name": "Morgan Freeman",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-27",
    "name": "Christian Bale",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-30",
    "name": "Henry Cavill",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-32",
    "name": "Gal Gadot",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-36",
    "name": "Cillian Murphy",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-38",
    "name": "Andrew Garfield",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-39",
    "name": "Tobey Maguire",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-81",
    "name": "Tom Hanks",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-60",
    "name": "Jim Carrey",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-40",
    "name": "Mark Ruffalo",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-44",
    "name": "Benedict Cumberbatch",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-45",
    "name": "Tom Hiddleston",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-43",
    "name": "Elizabeth Olsen",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-1",
    "name": "Chris Pratt",
    "aliases": "Star Lord Starlord",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-2",
    "name": "Chadwick Boseman",
    "aliases": "Black Panther TChalla",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-41",
    "name": "Paul Rudd",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-42",
    "name": "Jeremy Renner",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-3",
    "name": "Brie Larson",
    "aliases": "Captain Marvel",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-37",
    "name": "Robert Pattinson",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-58",
    "name": "Bruce Willis",
    "aliases": "",
    "category": "Hollywood",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "2-22",
    "name": "Jennifer Lawrence",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-25",
    "name": "Samuel L. Jackson",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-26",
    "name": "Denzel Washington",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-28",
    "name": "Heath Ledger",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-29",
    "name": "Joaquin Phoenix",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-31",
    "name": "Ben Affleck",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-33",
    "name": "Margot Robbie",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-34",
    "name": "Zendaya",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-46",
    "name": "Natalie Portman",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-47",
    "name": "Anne Hathaway",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-48",
    "name": "Emma Stone",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-53",
    "name": "Kate Winslet",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-56",
    "name": "Matt Damon",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-59",
    "name": "Nicolas Cage",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-61",
    "name": "Adam Sandler",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-85",
    "name": "Daniel Craig",
    "aliases": "James Bond",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-84",
    "name": "Harrison Ford",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-82",
    "name": "Al Pacino",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-83",
    "name": "Robert De Niro",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-94",
    "name": "Anthony Mackie",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-95",
    "name": "Don Cheadle",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-64",
    "name": "Michael B. Jordan",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-87",
    "name": "Liam Neeson",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "2-66",
    "name": "Pedro Pascal",
    "aliases": "",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-4",
    "name": "Jack Black",
    "aliases": "Kung Fu Panda",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-5",
    "name": "Jason Momoa",
    "aliases": "Aquaman",
    "category": "Hollywood",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-1",
    "name": "Virat Kohli",
    "aliases": "King Kohli VK",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-2",
    "name": "MS Dhoni",
    "aliases": "Mahendra Singh Dhoni Thala MSD Mahi",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-3",
    "name": "Sachin Tendulkar",
    "aliases": "Master Blaster",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-4",
    "name": "Rohit Sharma",
    "aliases": "Hitman",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-5",
    "name": "Jasprit Bumrah",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-6",
    "name": "Hardik Pandya",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-7",
    "name": "Ravindra Jadeja",
    "aliases": "Jaddu",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-8",
    "name": "Ravichandran Ashwin",
    "aliases": "R Ashwin",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-9",
    "name": "Yuvraj Singh",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-10",
    "name": "Suresh Raina",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-11",
    "name": "AB de Villiers",
    "aliases": "ABD Mr 360",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-12",
    "name": "Chris Gayle",
    "aliases": "Universe Boss",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-22",
    "name": "Shubman Gill",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-23",
    "name": "Rishabh Pant",
    "aliases": "",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-24",
    "name": "KL Rahul",
    "aliases": "K L Rahul",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-25",
    "name": "Suryakumar Yadav",
    "aliases": "SKY",
    "category": "Cricket",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "5-27",
    "name": "Gautam Gambhir",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-28",
    "name": "Virender Sehwag",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-29",
    "name": "Rahul Dravid",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-30",
    "name": "Sourav Ganguly",
    "aliases": "Dada",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-31",
    "name": "Anil Kumble",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-32",
    "name": "Kapil Dev",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-33",
    "name": "Harbhajan Singh",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-36",
    "name": "Mohammed Shami",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-37",
    "name": "Mohammed Siraj",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-40",
    "name": "Sanju Samson",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-41",
    "name": "Ruturaj Gaikwad",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-42",
    "name": "Shreyas Iyer",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-26",
    "name": "Yashasvi Jaiswal",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-62",
    "name": "Shikhar Dhawan",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-63",
    "name": "Dinesh Karthik",
    "aliases": "DK",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-16",
    "name": "David Warner",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-17",
    "name": "Steve Smith",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-18",
    "name": "Pat Cummins",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-19",
    "name": "Ben Stokes",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-21",
    "name": "Kane Williamson",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-47",
    "name": "Glenn Maxwell",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-54",
    "name": "Lasith Malinga",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-15",
    "name": "Rashid Khan",
    "aliases": "",
    "category": "Cricket",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "5-34",
    "name": "Zaheer Khan",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-35",
    "name": "Irfan Pathan",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-38",
    "name": "Kuldeep Yadav",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-39",
    "name": "Axar Patel",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-78",
    "name": "Ishan Kishan",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-79",
    "name": "Rinku Singh",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-80",
    "name": "Arshdeep Singh",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-81",
    "name": "Bhuvneshwar Kumar",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-58",
    "name": "Ricky Ponting",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-59",
    "name": "Shane Warne",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-61",
    "name": "Sunil Gavaskar",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-64",
    "name": "Shoaib Akhtar",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-65",
    "name": "Brett Lee",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-68",
    "name": "Andre Russell",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-13",
    "name": "Babar Azam",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-43",
    "name": "Jos Buttler",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-45",
    "name": "Trent Boult",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-46",
    "name": "Mitchell Starc",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-48",
    "name": "Faf du Plessis",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-51",
    "name": "Kumar Sangakkara",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-57",
    "name": "Brian Lara",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "5-20",
    "name": "Joe Root",
    "aliases": "",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-6",
    "name": "Smriti Mandhana",
    "aliases": "Smriti",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-7",
    "name": "Mithali Raj",
    "aliases": "Mithali",
    "category": "Cricket",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-8",
    "name": "Elon Musk",
    "aliases": "Tesla SpaceX X",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-9",
    "name": "Ratan Tata",
    "aliases": "Tata",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-10",
    "name": "Bill Gates",
    "aliases": "Microsoft",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-11",
    "name": "Mukesh Ambani",
    "aliases": "Reliance Jio Ambani",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-12",
    "name": "Mark Zuckerberg",
    "aliases": "Facebook Meta Zuck",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-13",
    "name": "Jeff Bezos",
    "aliases": "Amazon",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-14",
    "name": "Steve Jobs",
    "aliases": "Apple",
    "category": "Business figures",
    "tier": 0,
    "playTier": 0
  },
  {
    "id": "11-15",
    "name": "Gautam Adani",
    "aliases": "Adani",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-16",
    "name": "Sundar Pichai",
    "aliases": "Google Alphabet",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-17",
    "name": "Warren Buffett",
    "aliases": "Berkshire",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-18",
    "name": "Anand Mahindra",
    "aliases": "Mahindra",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-19",
    "name": "Jack Ma",
    "aliases": "Alibaba",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-20",
    "name": "Tim Cook",
    "aliases": "Apple",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-21",
    "name": "Satya Nadella",
    "aliases": "Microsoft",
    "category": "Business figures",
    "tier": 1,
    "playTier": 1
  },
  {
    "id": "11-22",
    "name": "Larry Page",
    "aliases": "Google",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-23",
    "name": "Sergey Brin",
    "aliases": "Google",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-24",
    "name": "N. R. Narayana Murthy",
    "aliases": "NR Narayana Murthy Infosys",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-25",
    "name": "Azim Premji",
    "aliases": "Wipro",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-26",
    "name": "Shiv Nadar",
    "aliases": "HCL",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-27",
    "name": "Jensen Huang",
    "aliases": "NVIDIA",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  },
  {
    "id": "11-28",
    "name": "Richard Branson",
    "aliases": "Virgin",
    "category": "Business figures",
    "tier": 2,
    "playTier": 2
  }
];
const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function distance(a,b){let r=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,r[j]+1,r[j-1]+(a[i-1]!==b[j-1]));r=n;}return r[b.length];}
function search(query,allowed=people,limit=24){const q=normalize(query),compact=q.replace(/ /g,'');if(!q)return allowed.slice(0,limit);return allowed.map(p=>{const name=normalize(p.name),a=normalize(p.aliases),all=name+' '+a,words=all.split(' '),ncompact=name.replace(/ /g,'');const score=name===q?0:a===q?1:name.startsWith(q)?2:words.some(w=>w.startsWith(q))?3:all.includes(q)||ncompact.includes(compact)||a.replace(/ /g,'').includes(compact)?4:q.length>=3&&words.some(w=>Math.abs(w.length-q.length)<=2&&distance(w,q)<=(q.length>=6?2:1))?5:99;return {p,score};}).filter(x=>x.score<99).sort((a,b)=>a.score-b.score||a.p.name.localeCompare(b.p.name)).slice(0,limit).map(x=>x.p);}
const api={people,search,normalize};if(typeof module!=='undefined')module.exports=api;else root.Celebrities=api;
})(typeof globalThis!=='undefined'?globalThis:this);
