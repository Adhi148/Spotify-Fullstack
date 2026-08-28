package com.spotifyBE.Backend.service;

import java.util.List;

import com.spotifyBE.Backend.entity.Song;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.SongDto;

public interface SongService 
{
	ResponseDto addSong(SongDto songDto);
	List<Song> getSongs(String type);
	Song getSongById(String id);
	List<Song> getSongsByTitle(String title);
	List<Song> getAllSongs();
}
