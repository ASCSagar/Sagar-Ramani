import { AboutExperience, type AboutStatMetric } from "@/components/about/about-experience";
import { educationData } from "@/data/education";
import { experienceData, getTotalCareerDurationFormatted } from "@/data/experience";
import { profileData } from "@/data/profile";
import { getPublishedProjects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About",
  description: `About ${profileData.name}, ${profileData.designation} with ${profileData.experience} of full-stack software development experience in Vadodara, Gujarat, India.`,
  path: "/about",
});

export default function AboutPage() {
  const totalTenure = getTotalCareerDurationFormatted();
  const publishedProjects = getPublishedProjects();
  const totalRoles = experienceData.reduce((sum, emp) => sum + emp.roles.length, 0);

  const stats: AboutStatMetric[] = [
    {
      id: "experience",
      targetNumber: 4,
      decimals: 0,
      suffix: "+",
      label: "Years Experience",
      detail: `${totalTenure} verified tenure`,
    },
    {
      id: "organizations",
      targetNumber: experienceData.length,
      decimals: 0,
      suffix: "",
      label: "Organizations",
      detail: `${totalRoles} progressive roles`,
    },
    {
      id: "systems",
      targetNumber: publishedProjects.length,
      decimals: 0,
      suffix: "",
      label: "Published Systems",
      detail: "Platforms & modules",
    },
    {
      id: "cgpa",
      targetNumber: 8.4,
      decimals: 1,
      suffix: "/10",
      label: "Academic CGPA",
      detail: educationData[0]?.shortInstitution ?? "SVIT, Vasad",
    },
  ];

  return (
    <AboutExperience
      profile={profileData}
      education={educationData}
      totalTenure={totalTenure}
      email={siteConfig.email}
      social={siteConfig.social}
      stats={stats}
    />
  );
}
