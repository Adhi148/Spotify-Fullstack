package com.spotifyBE.Backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.spotifyBE.Backend.entity.Song;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.SongDto;
import com.spotifyBE.Backend.service.SongService;

@RestController
@RequestMapping("/song")
@CrossOrigin(origins = "*")
public class SongController 
{
	
	@Autowired
	private SongService songService;
	
	@PostMapping("/add")
	public ResponseEntity<ResponseDto> addSong (@RequestBody SongDto songDto)
	{
		ResponseDto responseDto = songService.addSong(songDto);
		return ResponseEntity.status(HttpStatus.OK).body(responseDto);
	}
	
	@GetMapping("/getAllSongs")
	public ResponseEntity<List<Song>> getAllSongs()
	{
		return ResponseEntity.status(HttpStatus.OK).body(songService.getAllSongs());
	}
	
	
	@GetMapping("/get")
	public ResponseEntity<List<Song>> getSongs(@RequestParam String type)
	{
		return ResponseEntity.status(HttpStatus.OK).body(songService.getSongs(type));
	}
	
	@GetMapping("/getSongById")
	public ResponseEntity<Song> getSongById(@RequestParam String id)
	{
		return ResponseEntity.status(HttpStatus.OK).body(songService.getSongById(id));
	}
	
	@GetMapping("/getSongByName")
	public ResponseEntity<List<Song>> getSongByName(@RequestParam String title)
	{
		return ResponseEntity.status(HttpStatus.OK).body(songService.getSongsByTitle(title));
	}
}
