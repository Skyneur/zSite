import { JSX } from "react";

export interface DocSection {
    title: string;
    content: string | JSX.Element;
    subsections?: DocSection[];
  }
  
  export interface Documentation {
    id: string;
    name: string;
    description: string;
    version: string;
    lastUpdate: string;
    githubUrl?: string;
    sections: DocSection[];
  }