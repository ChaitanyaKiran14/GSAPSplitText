const Video = () => {
    return(
        <div className="video-section ">
            <iframe className="w-full rounded-[28px] h-screen pt-5 " src={`https://www.youtube.com/embed/Fpn1imb9qZg`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"allowFullScreen title="Embedded youtube"/>
        </div>
    )

}
export default Video