"use client";

import { useState } from "react";
import NavBar from "../components/NavBar";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  SquareArrowOutUpRight,
  Book,
  FileText,
  Video,
  PenTool,
  Link as LinkIcon,
  AlertTriangle,
} from "lucide-react";

/* ---------------- TYPES ---------------- */
type MaterialType = "textbooks" | "videos" | "practice";

interface MaterialItem {
  id: number;
  title: string;
  subject: string;
  description: string;
  type: "Video" | "PDF";
  duration?: string;
  url: string;
}

/* ---------------- SYLLABUS DATA ---------------- */
const syllabusData: Record<
  string,
  { topic: string; questions: number; weightage: string; difficulty: string }[]
> = {
  "Logical Reasoning": [
    { topic: "Series, Blood Relations, Family Tree", questions: 5, weightage: "16%", difficulty: "Moderate" },
    { topic: "Simple & Compound Interest", questions: 2, weightage: "6%", difficulty: "Easy" },
    { topic: "Direction Sense", questions: 2, weightage: "6%", difficulty: "Easy to Moderate" },
    { topic: "Puzzles", questions: 5, weightage: "16%", difficulty: "Moderate to Hard" },
    { topic: "Seating Arrangement", questions: 4, weightage: "13%", difficulty: "Moderate to Hard" },
    { topic: "Venn Diagram", questions: 2, weightage: "6%", difficulty: "Easy" },
    { topic: "Data Sufficiency", questions: 2, weightage: "6%", difficulty: "Moderate" },
    { topic: "Pie Charts", questions: 1, weightage: "3%", difficulty: "Easy" },
    { topic: "Bar and Line Graphs", questions: 1, weightage: "3%", difficulty: "Easy" },
    { topic: "Coding-Decoding", questions: 2, weightage: "6%", difficulty: "Easy to Moderate" },
    { topic: "Sets and Caselets", questions: 1, weightage: "3%", difficulty: "Moderate" },
    { topic: "Clocks and Calendars", questions: 1, weightage: "3%", difficulty: "Moderate" },
    { topic: "Syllogism", questions: 1, weightage: "3%", difficulty: "Easy" },
    { topic: "Percentages", questions: 1, weightage: "3%", difficulty: "Easy" },
    { topic: "Profit and Loss", questions: 1, weightage: "3%", difficulty: "Easy" },
    { topic: "Speed, Time and Distance", questions: 1, weightage: "3%", difficulty: "Easy to Moderate" },
    { topic: "Work and Time", questions: 1, weightage: "3%", difficulty: "Easy" },
  ],

  Mathematics: [
    { topic: "Number Theory", questions: 5, weightage: "26%", difficulty: "Moderate to Hard" },
    { topic: "Exponentials and Logarithms", questions: 2, weightage: "11%", difficulty: "Easy to Moderate" },
    { topic: "Probability and Statistics", questions: 4, weightage: "21%", difficulty: "Easy to Moderate" },
    { topic: "Permutation and Combinations", questions: 3, weightage: "16%", difficulty: "Easy to Difficult" },
    { topic: "Ratio and Proportion", questions: 3, weightage: "16%", difficulty: "Easy" },
    { topic: "Sets (Venn Diagrams)", questions: 3, weightage: "16%", difficulty: "Moderate" },
  ],
};

/* ---------------- MATERIAL DATA ---------------- */
const materials: Record<MaterialType, MaterialItem[]> = {
  textbooks: [
    {
      id: 1,
      title: "Logical Reasoning 1",
      subject: "Logical Reasoning",
      description: "Complete guide to Logical Reasoning",
      type: "PDF",
      url: "https://drive.google.com/file/d/1ceCVEs-xQ6_Ngw5AbzRoHVCwFhx6EHcO/view",
    },
    {
      id: 2,
      title: "Logical Reasoning 2",
      subject: "Logical Reasoning",
      description: "Advanced LR guide",
      type: "PDF",
      url: "https://drive.google.com/file/d/1ExYbaCOqc8k9BL3pMf-4p4JAJt02kqe5/view",
    },
    {
      id: 3,
      title: "Maths 1",
      subject: "Mathematics",
      description: "In-depth coverage of concepts",
      type: "PDF",
      url: "https://drive.google.com/file/d/1hOs_gqc0KntrJ3d5KztfJ1Ej-pI260la/view",
    },
  ],

  videos: [
    {
      id: 1,
      title: "NSET Logical Reasoning",
      subject: "Scaler Topics",
      description: "Scaler LR NSET course",
      duration: "1h 49m",
      type: "Video",
      url: "https://www.scaler.com/topics/course/AptitudeNSET/",
    },
    {
      id: 2,
      title: "NSET Mathematics",
      subject: "Scaler Topics",
      description: "Scaler Maths NSET course",
      duration: "2h 41m",
      type: "Video",
      url: "https://www.scaler.com/topics/course/MathsNSET/",
    },
    {
      id: 3,
      title: "Probability (FULL)",
      subject: "Mathematics",
      description: "Complete probability guide",
      duration: "5h 32m",
      type: "Video",
      url: "https://youtu.be/sYTW-mvxcOk",
    },
  ],

  practice: [
    {
      id: 1,
      title: "Question Bank 1",
      subject: "Math & LR",
      description: "Weekly practice set",
      type: "PDF",
      url: "https://drive.google.com/file/d/1O6qX1PIQjzF_4w3fJXpYk8ZX7UgSvZGZ/view",
    },
  ],
};

/* ---------------- UTILITY FUNCTIONS (TYPED) ---------------- */

const filteredMaterials = (type: MaterialType, search: string): MaterialItem[] =>
  materials[type].filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subject.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  );

const getIcon = (type: "Video" | "PDF") =>
  type === "Video" ? <Video className="h-4 w-4" /> : <FileText className="h-4 w-4" />;

/* ---------------- MAIN COMPONENT ---------------- */
export default function StudyMaterials() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-black text-white">
      <NavBar />

      <main className="container px-4 py-10">
        <h1 className="text-3xl font-bold">Study Materials</h1>
        <p className="text-gray-400 mb-8">Access curated resources to excel in Scaler NSET.</p>

        {/* ---------------- TABS ---------------- */}
        <Tabs defaultValue="syllabus" className="w-full">
          <TabsList className="w-full grid grid-cols-4 bg-gray-700 rounded-xl text-white">
            <TabsTrigger value="syllabus" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <PenTool className="h-4 w-4 mr-2" /> Weightage
            </TabsTrigger>

            <TabsTrigger value="textbooks" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Book className="h-4 w-4 mr-2" /> Textbooks
            </TabsTrigger>

            <TabsTrigger value="videos" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <Video className="h-4 w-4 mr-2" /> Videos
            </TabsTrigger>

            <TabsTrigger value="practice" className="data-[state=active]:bg-white data-[state=active]:text-black">
              <FileText className="h-4 w-4 mr-2" /> Practice
            </TabsTrigger>
          </TabsList>

          {/* ---------------- SYLLABUS TAB ---------------- */}
          <TabsContent value="syllabus" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(syllabusData).map(([section, topics]) => (
                <div key={section}>
                  <h2 className="text-xl font-semibold mb-4">{section}</h2>

                  <div className="bg-black border border-gray-800 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-900 text-gray-300">
                        <tr>
                          <th className="px-4 py-2 text-left">Topic</th>
                          <th className="px-4 py-2 text-center">#Qs</th>
                          <th className="px-4 py-2 text-center">Weightage</th>
                          <th className="px-4 py-2 text-left">Difficulty</th>
                        </tr>
                      </thead>

                      <tbody>
                        {topics.map((t, i) => (
                          <tr key={i} className="border-t border-gray-900">
                            <td className="px-4 py-2">{t.topic}</td>
                            <td className="px-4 py-2 text-center">{t.questions}</td>
                            <td className="px-4 py-2 text-center text-white font-semibold">{t.weightage}</td>
                            <td className="px-4 py-2 text-gray-300">{t.difficulty}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-black border border-gray-900 p-4 rounded-xl mt-6 flex gap-3">
              <AlertTriangle className="text-yellow-400" />
              <p className="text-gray-300 text-sm">This analysis is for reference only. Actual exam pattern may differ.</p>
            </div>
          </TabsContent>

          {/* ---------------- TEXTBOOKS TAB ---------------- */}
          <TabsContent value="textbooks" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials("textbooks", searchTerm).map((item) => (
                <Card key={item.id} className="bg-black border border-gray-800 text-white">
                  <CardHeader>
                    <div className="flex justify-between">
                      <Badge className="bg-gray-900 border-gray-800 text-gray-300">{item.subject}</Badge>
                      <div className="flex items-center gap-1 text-gray-400">{getIcon(item.type)}</div>
                    </div>

                    <CardTitle className="mt-2 hover:underline">
                      <a href={item.url} target="_blank">
                        {item.title}
                        <LinkIcon className="h-3 w-3 ml-1 inline" />
                      </a>
                    </CardTitle>

                    <CardDescription className="text-gray-400">{item.description}</CardDescription>
                  </CardHeader>

                  <CardFooter>
                    <a href={item.url} target="_blank" className="w-full">
                      <Button className="w-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800">
                        <SquareArrowOutUpRight className="h-4 w-4 mr-2" /> Download
                      </Button>
                    </a>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* ---------------- VIDEOS TAB ---------------- */}
          <TabsContent value="videos" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials("videos", searchTerm).map((item) => (
                <Card key={item.id} className="bg-black border border-gray-800 text-white">
                  <CardHeader>
                    <div className="flex justify-between">
                      <Badge className="bg-gray-900 border-gray-800 text-gray-300">{item.subject}</Badge>
                      <div className="flex items-center text-gray-400">
                        <Video className="h-4 w-4 mr-1" /> Video
                      </div>
                    </div>

                    <CardTitle className="hover:underline">
                      <a href={item.url} target="_blank">
                        {item.title}
                      </a>
                    </CardTitle>

                    <CardDescription className="text-gray-400">{item.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-300">Duration: {item.duration}</p>
                  </CardContent>

                  <CardFooter>
                    <a href={item.url} target="_blank" className="w-full">
                      <Button className="w-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800">
                        Watch
                      </Button>
                    </a>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* ---------------- PRACTICE TAB ---------------- */}
          <TabsContent value="practice" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials("practice", searchTerm).map((item) => (
                <Card key={item.id} className="bg-black border border-gray-800 text-white">
                  <CardHeader>
                    <div className="flex justify-between">
                      <Badge className="bg-gray-900 border-gray-800 text-gray-300">{item.subject}</Badge>
                      <div className="text-gray-400 flex gap-1 items-center">{getIcon(item.type)}</div>
                    </div>

                    <CardTitle className="hover:underline">
                      <a href={item.url} target="_blank">
                        {item.title}
                      </a>
                    </CardTitle>

                    <CardDescription className="text-gray-400">{item.description}</CardDescription>
                  </CardHeader>

                  <CardFooter>
                    <a href={item.url} target="_blank" className="w-full">
                      <Button className="w-full bg-gray-900 border border-gray-800 text-white hover:bg-gray-800">
                        <SquareArrowOutUpRight className="h-4 w-4 mr-2" /> Download
                      </Button>
                    </a>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
