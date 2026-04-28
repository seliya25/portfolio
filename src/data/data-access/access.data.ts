import profile from "@/data/profile.json"
import linkData from "@/data/quickLinks.json"
import socialLinkData from "@/data/socialLinks.json"
import skills from "@/data/skills.json"
import projects from "@/data/projects.json"
import cv from "@/data/cv.json"


/** Expected profile structure */
interface Profile {
  name: string;
  title: string;
  bio: string;
  profileImage: string[];
}

// expected quick links structure
interface Links {
  links:string[],
  refs:string[]
}

// expected social links structure
interface SocialLinks {
  name: string[],
  path: string[],
  link: string[]
}

// expected skills structure
interface Skills {
  languages: string[],
  frameworks: string[],
  tools: string[],
  lnIcons: string[],
  framIcons: string[],
  toolIcons: string[]
}

// expected project structure
interface Project {
  title: string,
  description: string,
  images: string[],
  tools: string[]
}

interface CV {
  icon: string,
  file: string
}

/**
 * Returns validated profile data.
 */
export function getProfile(): Profile {
  // destructuring
  const { name, title, bio, profileImage } = profile as Profile;

  if (typeof name !== "string") throw new Error("Invalid name");
  if (typeof title !== "string") throw new Error("Invalid title");
  if (typeof bio !== "string") throw new Error("Invalid bio");
  if (!Array.isArray(profileImage)) throw new Error("profileImage must be an array");
  if (profileImage.length < 1) throw new Error("profileImage must contain at least one image");
  if (!profileImage.every(img => typeof img === "string")) throw new Error("profileImage must contain only string paths");

  return { name, title, bio, profileImage };
}

export function getNavLinks(): Links {
  // detructuring
  const { links, refs } = linkData as Links;

  if (!Array.isArray(links)) throw new Error("Invalid link structure");
  if (!Array.isArray(refs)) throw new Error("Invalid refs structure");
  if(links.length != 4) throw new Error("Invalid number of links" + links.length + " != 4");
  if(refs.length != 4) throw new Error("Invalid number of links" + refs.length + " != 4");
  if(!links.every(link => typeof link === "string")) throw new Error("Links should only contain string labels");
  if(!refs.every(ref => typeof ref === "string")) throw new Error("references should only contain string paths");

  return {links, refs};
}

export function getSocialLinks(): SocialLinks {
  const { name, path, link } = socialLinkData as SocialLinks;

  if(!Array.isArray(name)) throw new Error("Invalid name structure");
  if(!Array.isArray(path)) throw new Error("Invalid path structure");
  if(!Array.isArray(link)) throw new Error("Invalid link structure");

  if(name.length != 2) throw new Error("Invalid number of names" + name.length + " != 2");
  if(path.length != 3) throw new Error("Invalid number of paths" + path.length + " != 3");
  if(link.length != 2) throw new Error("Invalid number of links" + link.length + " != 2");

  if(!name.every(name => typeof name === "string")) throw new Error("Names should only contain string labels");
  if(!path.every(path => typeof path === "string")) throw new Error("Paths should only contain string labels");
  if(!link.every(link => typeof link === "string")) throw new Error("Links should only contain string labels");

  return { name, path, link }
}

export function getSkills(): Skills {
  const { languages, frameworks, tools, lnIcons, framIcons, toolIcons } = skills as Skills;

  if(!Array.isArray(languages)) throw new Error("Invalid language structure");
  if(!Array.isArray(frameworks)) throw new Error("Invalid framework structure");
  if(!Array.isArray(tools)) throw new Error("Invalid tools structure");  
  if(!Array.isArray(lnIcons)) throw new Error("Invalid link Icon structure");  
  if(!Array.isArray(framIcons)) throw new Error("Invalid framwework icon structure");  
  if(!Array.isArray(toolIcons)) throw new Error("Invalid tool icon structure"); 
  
  
  if(!languages.every(language => typeof language === "string")) throw new Error("languages should only contain string labels");
  if(!frameworks.every(fram => typeof fram === "string")) throw new Error("frameworks should only contain string labels");
  if(!tools.every(tool => typeof tool === "string")) throw new Error("tools should only contain string labels");
  if(!lnIcons.every(tool => typeof tool === "string")) throw new Error("language icons should only contain string labels");
  if(!framIcons.every(fraIcon => typeof fraIcon === "string")) throw new Error("framework icons should only contain string labels");
  if(!toolIcons.every(tIcon => typeof tIcon === "string")) throw new Error("tool icons should only contain string labels");

  return { languages, frameworks, tools, lnIcons, framIcons, toolIcons };
}

export function getProjects(): Project[] {
  const data = projects as Project[];

  // to check if data is within an array container 
  if(!Array.isArray(data)) {
    throw new Error("Projects must be array");
  }

  data.forEach((project, index) => {
    if (typeof project.title !== "string") {
      throw new Error(`Project[${index}] title must be a string`);
    }

    if (typeof project.description !== "string") {
      throw new Error(`Project[${index}] description must be a string`);
    }

    if (!Array.isArray(project.images)) {
      throw new Error(`Project[${index}] images must be an array`);
    }

    if (!project.images.every(img => typeof img === "string")) {
      throw new Error(`Project[${index}] images must contain only strings`);
    }

    if (!Array.isArray(project.tools)) {
      throw new Error(`Project[${index}] tools must be an array`);
    }

    if (!project.tools.every(tool => typeof tool === "string")) {
      throw new Error(`Project[${index}] tools must contain only strings`);
    }
  });

  return data;
}

export function getCV(): CV {
  const { icon, file } = cv as CV;

  if (typeof icon !== "string" || icon.length === 0) {
    throw new Error("Invalid icon path");
  }

  if (typeof file !== "string" || file.length === 0) {
    throw new Error("Invalid file path");
  }

  return { icon, file };
}