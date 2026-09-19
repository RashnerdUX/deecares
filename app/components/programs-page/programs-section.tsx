import { MdOutlineCheckCircleOutline, MdOutlineChevronRight, MdOutlineGavel, MdOutlineHealthAndSafety, MdOutlineHome, MdOutlineVolunteerActivism } from "react-icons/md";
import { Link } from "react-router";

const listOfPrograms: ProgramCardProps[] = [
  {
    pillar: "Health",
    pillarIcon: <MdOutlineHealthAndSafety />,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEBViud4M_m07nxFabbulbfkju3BV95wfZfMMaoBi2mvaBjnLTfNm4s1PY1M3Q3pDXZzRu1vqxStfsl2HlaeUFoMyW-cKp7GqoU8Ol4A0zSbqGU-NEY4iJE-z7S_jVRwFAcbxLI-QzATyFjG-EH1_RoE07krvfmeRiJyw-9i3MkVkEsdbd_BVqb6NrAT7h9OiOv0Z7-V8UWRlfg-1Ii30bDmUaVLSWc4Ulikk6o38ZRY8d7gLKBc3XpInGZBbEvN6c4UvFPKeXCQ",
    altText: "A professional medical environment in Nigeria where a healthcare worker is gently checking the blood pressure of an elderly gentleman. The lighting is bright and clean, reflecting a high standard of clinical care. The scene is filled with professional blue and white tones, matching the DeeCares primary color palette. The mood is one of focused care and reassurance, highlighting the preventive health mission of the foundation.",
    title: "Preventive health",
    body: "Reducing morbidity through early detection, regular screenings, and specialized geriatric medical assistance for underserved populations.",
    programPoints: [
      {text: "Bi-weekly community mobile health clinics",},
      {text: "Chronic disease management for hypertension & diabetes",},
      {text: "Free access to essential geriatric medication",}
    ],
    keyStatistic: "15k+",
    keyStatisticTitle: "Seniors Treated",
    programUrl: "#"
  },
  {
    pillar: "Social",
    pillarIcon: <MdOutlineVolunteerActivism />,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhOSUU6ARtA0tuG0rY3US6GcP5naW_uLdORbXb5tg7OICrWq4mVsK7O10FArlgGQWsvlubSnXzamoXotwDizfrmy8rNGs07nKrV8478S787RvAQmCb-Z-mBoBqRsM80oqGEnITQ-NY-G5Y9Cjx_K1T4RjEjvZQrk-kacmKEybZB_zhzTZVSsatm7xAl9Sxqi1dA5ZGbwSnFrI3LJT7ZdqmTOwD5OTYaaHMS_wt7zpSmqMP7pwcennUPyTZAKNxtTwuTBlldk9zlA",
    altText: "A vibrant outdoor community center in Nigeria where a group of elderly men and women are engaged in a traditional board game, laughing and talking. The scene is bathed in warm afternoon sunlight, creating high-contrast shadows and a feeling of lively energy. The colors are rich and saturated, featuring deep reds and earthy tones that reflect Nigerian culture. The focus is on the joy of human connection and the prevention of social isolation.",
    title: "Wellness & Socialization",
    body: "Combating senior isolation and mental decline through active community engagement, recreation, and peer support networks.",
    programPoints: [
      {text: "Senior Activity Centers in 12 local governments",},
      {text: "Digital literacy workshops for grand-parents",},
      {text: "Intergenerational mentorship programs",}
    ],
    keyStatistic: "40%",
    keyStatisticTitle: "Isolation Reduction",
    programUrl: "#"
  },
  {
    pillar: "Home",
    pillarIcon: <MdOutlineHome />,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMC-wWdPaNVQZ0aRebMuVi2srqaHiBv_nl02PpoJUqptdHRXMKwfYfzZgViB41-5zvFhmldW8YnvAx99O3w-TkhX6cKoF_ukXtIFwERyKzrXyZ_DeT8xSbLWW62w0gT1xb8mrOW7Qj_KS256W-sakCX2P8lA9HUKSSZjJl94ywLEkCkz7F5BAa2sN75W6kKa8JM1R73-gSTA-Id4Z_q-FLijEjCMLZqnJGfy7zR0zdFdPo8B1_Oqzhg4fgSFobUSzIy8n3ZsXaaA",
    altText: "A heartwarming scene of a young volunteer in a DeeCares branded t-shirt visiting an elderly woman at her home. The volunteer is assisting with a daily task, showing a compassionate and respectful interaction. The lighting is soft, coming through a nearby window, creating a domestic and intimate atmosphere. The composition is close and personal, focusing on the supportive relationship and the mission of bringing care to those who cannot leave their homes.",
    title: "Home & Visit Care",
    body: "Reaching the homebound with compassionate care, providing domestic assistance and professional monitoring for those with limited mobility.",
    programPoints: [
      {text: "In-home palliative and hospice care support",},
      {text: "Nutritional support and grocery deliveries",},
      {text: "Sanitation and home safety improvements",}
    ],
    keyStatistic: "5200",
    keyStatisticTitle: "Visits Annually",
    programUrl: "#"
  },
  {
    pillar: "Advocacy",
    pillarIcon: <MdOutlineGavel />,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBma8KBt7qlNGqwt9NNu8aJzl-NgdOE2s46nwdVH3Q1O0XOYIwNuDRvty4FRjeF-__XgRxesglWBqnA_56KdyE5XpVuepgH09xnaSuz6JsQxjWbTZ052l4vzQ9OKHQ0B8btjseqHVQxYaifhe2MZRU5sY_8-9veSVZLCnQYRgW78T7JQAaQ8T1xSs2eaNeQ7AGUOpaEztlGzeRuqjEj2dd6DwJQHjAQXx2pAHNoMNjCpYyFZK6dLw48DGvBuMXsSCWILlgCDXfBsA",
    altText: "A formal meeting room where diverse stakeholders, including legal advocates and senior representatives, are discussing policy. The scene is bright and corporate, with clean lines and a professional Nigerian context. The mood is serious yet hopeful, capturing the spirit of systemic change and legislative advocacy. The palette includes professional greys, whites, and corporate blues, emphasizing the foundation's reliability and influence.",
    title: "Advocacy & Rights",
    body: "Influencing policy changes and legal frameworks to protect the rights of senior citizens and ensure sustainable governmental support.",
    programPoints: [
      {text: "Legal aid for property and inheritance rights",},
      {text: "Public awareness campaigns against elder abuse",},
      {text: "Policy lobbying for national pension reform",}
    ],
    keyStatistic: "3",
    keyStatisticTitle: "Bills Sponsored",
    programUrl: "#"
  },
]

const CoreProgramsSection = () => {
  return (
    <>
      <section className="py-24 bg-neutral-background">
        <div className="max-w-300 mx-auto w-full px-4 relative">
          {/* Header */}
          <div className="flex flex-wrap justify-between mb-10">
            <div className="space-y-4">
              <h2 className="text-primary font-bold text-5xl">Our Core Programs</h2>
              <p className="text-foreground/70 font-normal text-md">Sustainable programs for the well being of Senior citizens</p>
            </div>
          </div>

          {/* Program Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {listOfPrograms.map((program, index) => (
              <ProgramCard 
                key={index}
                pillar={program.pillar}
                pillarIcon={program.pillarIcon}
                imageUrl={program.imageUrl}
                altText={program.altText}
                title={program.title}
                body={program.body}
                programPoints={program.programPoints}
                keyStatistic={program.keyStatistic}
                keyStatisticTitle={program.keyStatisticTitle}
                programUrl={program.programUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default CoreProgramsSection;


interface ProgramPillarItemProps {
  text: string,
}
const ProgramPillarItem = ({text}:ProgramPillarItemProps) => {
  return (
    <div className="flex items-center flex-wrap gap-2">
      <MdOutlineCheckCircleOutline size={24} className="text-success"/>
      <span className="text-sm text-foreground font-medium text-wrap">{text}</span>
    </div>
  )
}

interface ProgramCardProps {
  pillar: string,
  pillarIcon: React.ReactNode,
  imageUrl: string,
  altText: string,
  title: string,
  body: string,
  programPoints: ProgramPillarItemProps[],
  keyStatistic: string,
  keyStatisticTitle: string,
  programUrl: string,
}
const ProgramCard = ({pillar, pillarIcon, imageUrl, altText, title, body, programPoints, keyStatistic, keyStatisticTitle, programUrl}:ProgramCardProps) => {
  return (
    <div className="bg-surface rounded-3xl overflow-hidden shadow-sm program-card-hover transition-all duration-300 flex flex-col group">
      {/* Program image */}
      <div className="h-64 relative overflow-hidden">
        <img src={imageUrl} alt={altText} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
        <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-1">
          {pillarIcon}
          <span className="text-sm font-medium text-primary uppercase tracking-wider">{pillar}</span>
        </div>
      </div>
      {/* Text */}
      <div className="p-5 grow flex flex-col">
        <h3 className="font-bold text-4xl mb-8 text-foreground/80">{title}</h3>
        <p className="text-foreground/60 font-base mb-6">{body}</p>
        <div className="space-y-2 mb-10">
          {programPoints.map((point, index) => (
            <ProgramPillarItem
              key={index}
              text={point.text}
            />
          ))}
        </div>
      </div>
      {/* The footer */}
      <div className="mt-auto pt-2 pb-3 border-t border-outline-variant flex items-center justify-between px-8">
        <div className="flex flex-col">
          <span className="text-primary font-bold text-4xl">{keyStatistic}</span>
          <span className="text-xs font-normal text-foreground/70 uppercase">{keyStatisticTitle}</span>
        </div>
        <Link to={programUrl} className="flex items-center gap-1 text-primary text-base font-medium hover:gap-2 transition-all">
          Learn More
          <MdOutlineChevronRight />
        </Link>
      </div>
    </div>
  )
}

