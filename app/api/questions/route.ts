// app/api/questions/route.ts
import { NextResponse } from "next/server";

const QUESTIONS = [
  {
    sectionId: "lr",
    sectionName: "Logical Reasoning",
    sectionTimeSeconds: 60 * 8, // 8 minutes for demo
    questions: [
      {
        id: "lr-1",
        question: "Which of the following is NOT a prime number?",
        options: ["2", "3", "9", "11"],
        answerIndex: 2,
      },
      {
        id: "lr-2",
        question: "In a family, A is the brother of B. B is the father of C. How is A related to C?",
        options: ["Uncle", "Brother", "Cousin", "Father"],
        answerIndex: 0,
      },
      {
        id: "lr-3",
        question: "The missing number in the series 2, 6, 12, 20, ? is",
        options: ["30", "26", "28", "24"],
        answerIndex: 2,
      },
    ],
  },
  {
    sectionId: "math",
    sectionName: "Mathematics",
    sectionTimeSeconds: 60 * 10, // 10 minutes
    questions: [
      {
        id: "m-1",
        question: "What is 15% of 200?",
        options: ["25", "30", "35", "40"],
        answerIndex: 1,
      },
      {
        id: "m-2",
        question: "Solve: 3x + 7 = 22",
        options: ["x = 3", "x = 5", "x = 7", "x = 9"],
        answerIndex: 1,
      },
      {
        id: "m-3",
        question: "Next number in 2, 4, 8, 16, ?",
        options: ["32", "24", "18", "36"],
        answerIndex: 0,
      },
    ],
  },
];

export async function GET() {
  return NextResponse.json({ sections: QUESTIONS });
}
