"use client";
import SongCarousel from "./SongCarousel";
import { useRef, useState, useEffect } from "react";
import SectionGeneral from "../../general/SectionGeneral";
import SongDetails from "./SongDetails";
import { Song } from "@/app/utils/types";

// Songs
const songs: Song[] = [
  {
    title: "Euphoria",
    audio: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/cover1.jpg",
  },
  {
    title: "Black Box Funky",
    audio: "/assets/media/black-box-funky.mp3",
    image: "/assets/content-img/cover2.jpg",
  },
  {
    title: "Fashion Red Tape",
    audio: "/assets/media/fashion-red-tape.mp3",
    image: "/assets/content-img/cover5.jpg",
  },
  {
    title: "Club Music",
    audio: "/assets/media/sub_clair-club-music-624240.mp3",
    image: "/assets/content-img/cover4.jpg",
  },
  {
    title: "Party Music",
    audio: "/assets/media/monume-club-party-dance-music-629788.mp3",
    image: "/assets/content-img/cover6.jpg",
  },
  {
    title: "Speed Garage",
    audio: "/assets/media/alex-morgan-speed-garage-601092.mp3",
    image: "/assets/content-img/cover7.jpg",
  },
];
const AudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    audioRef.current?.load();
  }, []);

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSong, setActiveSong] = useState(0);
  const [playedTime, setPlayedTime] = useState(0);
  const [songDuration, setSongDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const handlePlay = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };
  const handleEnd = () => {
    setIsPlaying(false);
  };

  const changeSong = (index: number) => {
    setActiveSong(index);
    if (audioRef.current) audioRef.current.autoplay = true;
    setIsPlaying(true);
  };

  const handleImageClick = (index: number) => {
    if (activeSong === index) {
      handlePlay();
    } else {
      changeSong(index);
    }
  };

  const handleSongDuration = () => {
    if (!audioRef.current) return;
    setSongDuration(audioRef.current.duration);
  };
  const handleSeek = (value: number[]) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = value[0];
  };

  const handleTimeChange = () => {
    if (!audioRef.current) return;
    setPlayedTime(audioRef.current.currentTime);
  };
  const handleVolume = (value: number[]) => {
    if (!audioRef.current) return;
    setVolume(value[0]);
    audioRef.current.volume = value[0];
  };
  const handleNextSong = () => {
    changeSong(activeSong !== songs.length - 1 ? activeSong + 1 : 0);
  };
  const handlePreviousSong = () => {
    changeSong(activeSong !== 0 ? activeSong - 1 : songs.length - 1);
  };
  const handleShuffle = () => {
    setIsPlaying(false);
    let newSong = activeSong;
    while (newSong === activeSong) {
      newSong = Math.floor(Math.random() * songs.length);
    }
    changeSong(newSong);
  };
  const handleMute = () => {
    if (!audioRef.current) return;
    if (volume > 0) {
      setVolume(0);
      audioRef.current.volume = 0;
    } else {
      setVolume(1);
      audioRef.current.volume = 1;
    }
  };
  return (
    <>
      <SectionGeneral
        title="Night Club Track"
        className="bg-background page-grid"
      >
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeChange}
          onLoadedMetadata={handleSongDuration}
          onEnded={handleEnd}
          src={songs[activeSong].audio}
        ></audio>
        <SongDetails
          playedTime={playedTime}
          songDuration={songDuration}
          handleSeek={handleSeek}
          songs={songs}
          activeSong={activeSong}
          handleMute={handleMute}
          handleNextSong={handleNextSong}
          handlePreviousSong={handlePreviousSong}
          handlePlay={handlePlay}
          handleShuffle={handleShuffle}
          handleVolume={handleVolume}
          isPlaying={isPlaying}
          volume={volume}
        />
        <SongCarousel
          songs={songs}
          activeSong={activeSong}
          isPlaying={isPlaying}
          handleImageClick={handleImageClick}
        />
      </SectionGeneral>
    </>
  );
};

export default AudioPlayer;
