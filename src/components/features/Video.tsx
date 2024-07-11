import React from "react";
import dynamic from 'next/dynamic'

interface Subtitle {
    src: string;
    kind?: "subtitles" | "captions";
    srcLang?: string;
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
            {subtitles && subtitles.map(({src, kind, srcLang, label}) => (
                <track key={src} src={src} kind={kind} srcLang={srcLang} label={label}/>
            ))}
            <source src={src} type="video/mp4" width={width}/>
            Your browser does not support the video tag.
        </video>
    );
};

export default Video;
