import React from "react";

interface Subtitle {
    src: string;
    kind?: "subtitles" | "captions";
    srclang?: string;
    label?: string;
}

interface Props {
    className?: string;
    id?: string;
    width?: string;
    height?: string;
    src: string;
    subtitles?: Subtitle[];
}

const Video: React.FC<Props> = ({
                                    className,
                                    id,
                                    src,
                                    width,
                                    height,
                                    subtitles,
                                }) => {
    return (
        <video className={className} id={id} width={width} height={height} controls>
            {subtitles && subtitles.map(({ src, kind, srclang, label }) => (
                <track key={src} src={src} kind={kind} srclang={srclang} label={label} />
            ))}
            <source src={src} type="video/mp4" width={width}/>
            Your browser does not support the video tag.
        </video>
    );
};

export default Video;
