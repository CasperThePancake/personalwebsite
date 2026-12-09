import { IconCalendar, IconLinkFilled, IconFolder } from '@tabler/icons-react'

interface Props {
    title: string,
    type?: string,
    description: string,
    startTime?: string,
    endTime?: string,
    link?: string | (() => void),
    backgroundColor?: string,
}

const colors: Record<string, string> = {
    "Active": '#b9f09c',
    "Finished": '#8eb5f5',
    "Cancelled": '#ed8b64',
    "Planned": 'lightGrey'
}

export const ProjectCard = ({ title, description, startTime, endTime, backgroundColor, type, link }: Props) => {
    if (!backgroundColor) {
        backgroundColor = type !== undefined ? (colors[type] ?? 'lightGrey') : 'lightGrey'
    }
    
    return (
        <div
            className="flex flex-col border-2 rounded-md border-black pl-4 pr-4 pt-2 pb-2 w-100 h-full"
            style={{ backgroundColor: backgroundColor }}
        >
            <div className="flex flex-row mb-2 border-b-2 border-black">
                <p className="text-lg font-semibold">{title}</p>
                {type && <div className="flex flex-row items-center ml-auto"><IconFolder className="mr-1" fill="white" /> {type} </div>}
            </div>
            <div className="flex flex-row gap-2">
                {startTime && <div className="flex flex-row items-center"><IconCalendar className="mr-1" fill="white" /> {startTime} - {endTime ? endTime : "now"}</div>}
            </div>
            <p className="mt-2 text-sm">{description}</p>
            {link && (
                <div className="flex flex-row justify-center mt-auto">
                    {typeof link === 'string' ? (
                        <a href={link} target="_blank" rel="noreferrer" className="flex flex-row">
                            <IconLinkFilled className="mr-1" fill="black" />
                            Check it out!
                        </a>
                    ) : (
                        <button type="button" onClick={link} className="flex flex-row cursor-pointer">
                            <IconLinkFilled className="mr-1" fill="black" />
                            Check it out!
                        </button>
                    )}
                </div>
            )}
            </div>
    )
}