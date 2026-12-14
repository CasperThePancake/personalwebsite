import { IconCalendar, IconMapPin2, IconFolder } from "@tabler/icons-react";

interface Props {
  title: string;
  type?: string;
  description: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  backgroundColor?: string;
}

const colors: Record<string, string> = {
  Volunteering: "#b9f09c",
  Skill: "#8eb5f5",
  "Summer job": "#ed8b64",
  Studies: "#f5f293",
};

export const ExperienceCard = ({
  title,
  description,
  startTime,
  endTime,
  backgroundColor,
  type,
  location,
}: Props) => {
  if (!backgroundColor && type) {
    backgroundColor =
      type !== undefined ? (colors[type] ?? "lightGrey") : "lightGrey";
  }

  return (
    <div
      className="border-2 rounded-md border-black px-4 py-2 max-w-[25rem] w-4/5"
      style={{ backgroundColor }}
    >
      <div className="flex flex-row mb-2 border-b-2 border-black">
        <p className="text-lg font-semibold">{title}</p>
        {type && (
          <div className="flex flex-row items-center ml-auto">
            <IconFolder className="mr-1" fill="white" /> {type}{" "}
          </div>
        )}
      </div>
      <div className="flex flex-row gap-2">
        {location && (
          <div className="flex flex-row items-center">
            <IconMapPin2 className="mr-1" fill="white" /> {location}{" "}
          </div>
        )}
        {startTime && (
          <div className="flex flex-row items-center">
            <IconCalendar className="mr-1" fill="white" /> {startTime} -{" "}
            {endTime ? endTime : "now"}
          </div>
        )}
      </div>
      <p className="mt-2 text-sm">{description}</p>
    </div>
  );
};
