const mongoose = require('mongoose');
require('dotenv').config();
const Course = require('./models/Course');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/onlinelearning';

const courses = [
  {
    title: "Full Stack Web Development",
    price: 99.99,
    description: "Master HTML, CSS, JavaScript, React, and Node.js from scratch.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/ecommerce/accessories-bag.jpg",
    requirements: ["Basic computer knowledge"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Introduction", description: "Getting started with Web Dev", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Python for Data Science",
    price: 79.99,
    description: "Learn Python libraries like Pandas, NumPy, and Matplotlib for data analysis.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/landscapes/beach-boat.jpg",
    requirements: ["Mathematics basics"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Python Basics", description: "Variables and Data Types", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "UI/UX Design Masterclass",
    price: 59.99,
    description: "Learn Figma, Adobe XD, and design principles for modern web apps.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/animals/reindeer.jpg",
    requirements: ["Creative mindset"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Design Basics", description: "Color Theory and Typography", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Mobile App Development with Flutter",
    price: 89.99,
    description: "Build beautiful cross-platform apps for iOS and Android.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/food/pot-mussels.jpg",
    requirements: ["Basic programming concepts"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Dart Basics", description: "Learning Dart language", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Machine Learning with R",
    price: 84.99,
    description: "Deep dive into statistical learning and ML algorithms using R.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/people/smiling-man.jpg",
    requirements: ["Statistics knowledge"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Intro to R", description: "Environment setup", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Cyber Security Fundamentals",
    price: 69.99,
    description: "Protect systems and networks from digital attacks.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/bike.jpg",
    requirements: ["Networking basics"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Security Concepts", description: "CIA Triad and more", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Digital Marketing Strategy",
    price: 49.99,
    description: "Master SEO, SEM, and Social Media Marketing.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/food/fish-vegetables.jpg",
    requirements: ["None"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "SEO Basics", description: "Keywords and Ranking", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "AWS Cloud Practitioner",
    price: 94.99,
    description: "Learn cloud computing concepts and AWS services.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/landscapes/nature-mountains.jpg",
    requirements: ["IT basics"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Cloud Essentials", description: "What is Cloud?", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Blockchain for Developers",
    price: 109.99,
    description: "Build decentralized apps (DApps) on Ethereum.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/animals/three-dogs.jpg",
    requirements: ["JavaScript basics"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Web3 Intro", description: "Smart Contracts and Solidity", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  },
  {
    title: "Excel Data Analysis Mastery",
    price: 39.99,
    description: "Advanced formulas, pivot tables, and dashboards.",
    imageUrl: "https://res.cloudinary.com/dgosdgcem/image/upload/v1731006398/samples/food/spices.jpg",
    requirements: ["Basic Excel"],
    instructorEmail: "instructor@example.com",
    sections: [
      { title: "Advanced Formulas", description: "VLOOKUP, INDEX/MATCH", videoUrl: "https://res.cloudinary.com/demo/video/upload/v1631521403/sample_video.mp4" }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');
    
    // Clear existing courses (Optional - comment out if you want to keep existing)
    // await Course.deleteMany({});
    
    await Course.insertMany(courses);
    console.log('10 Default courses added successfully!');
    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
