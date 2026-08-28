package com.spotifyBE.Backend.service;
import java.util.List;

import com.spotifyBE.Backend.entity.Playlist;
import com.spotifyBE.Backend.payload.PlayListDto;
import com.spotifyBE.Backend.payload.ResponseDto;

public interface PlayListService 
{
	ResponseDto createPlayList(PlayListDto playListDto);
	List<Playlist> getPlayLists();
	Playlist getPlaylistById(String id);
	ResponseDto updatePlaylist(PlayListDto playListDto);
}
