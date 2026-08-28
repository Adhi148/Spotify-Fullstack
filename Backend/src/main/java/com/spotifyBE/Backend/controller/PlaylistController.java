package com.spotifyBE.Backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;	
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.spotifyBE.Backend.entity.Playlist;
import com.spotifyBE.Backend.payload.PlayListDto;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.service.PlayListService;

@RestController
@RequestMapping("/Playlist")
@CrossOrigin(origins = "*")
public class PlaylistController 
{
	@Autowired
	private PlayListService playListService;
	
	@PostMapping("/createPlaylist")
	public ResponseEntity<ResponseDto> createPlayList(@RequestBody PlayListDto playListDto)
	{
		ResponseDto responseDto = playListService.createPlayList(playListDto);
		return ResponseEntity.ok(responseDto);
	}
	
	@GetMapping("/getAllPlaylist")
	public ResponseEntity<List<Playlist>> getAllPlayList()
	{
		List<Playlist> playlists = playListService.getPlayLists();
		return ResponseEntity.ok(playlists);
	}
	
	@GetMapping("/getPlaylistById")
	public ResponseEntity<Playlist> getPlaylistById(@RequestParam String id)
	{
		Playlist playlists = playListService.getPlaylistById(id);
		return ResponseEntity.ok(playlists);
	}
	
	@PutMapping("/updatePlaylist")
	public ResponseEntity<ResponseDto> updatePlaylist(@RequestBody PlayListDto playListDto)
	{
		ResponseDto responseDto = playListService.updatePlaylist(playListDto);
		return ResponseEntity.ok(responseDto);
	}
}
