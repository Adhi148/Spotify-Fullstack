package com.spotifyBE.Backend.service.serviceImplementation;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.spotifyBE.Backend.entity.Song;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.payload.SongDto;
import com.spotifyBE.Backend.repository.SongRepository;
import com.spotifyBE.Backend.service.SongService;

@Service
public class SongServiceImplementation implements SongService
{
	
	@Autowired
	private ModelMapper modelMapper;
	
	@Autowired
	private SongRepository songRepository;

	@Override
	public ResponseDto addSong(SongDto songDto) {
		ResponseDto saveSong = new ResponseDto();
		try {
			Song song = modelMapper.map(songDto, Song.class);
			song.setDirectorName(songDto.getDirectorName());
			song.setSourceName(songDto.getSourceName());
			song.setDuration(songDto.getDuration());
			song.setTitle(songDto.getTitle());
			song.setType(songDto.getType());
			song.setUrl(songDto.getUrl());
			song.setLang(songDto.getLang());
			song.setImageUrl(songDto.getImageUrl());
			if (songDto.getReleaseDate() != null && !songDto.getReleaseDate().isEmpty()) {
			    song.setReleaseDate(LocalDate.parse(songDto.getReleaseDate()));
			}
			
			System.out.println(song);

			songRepository.save(song);
			
			saveSong.setMessage("Song Saved");
			saveSong.setStatusCode(HttpStatus.OK.value());
			
			return saveSong;
			
		} catch (Exception e) {
			e.printStackTrace();
			saveSong.setError("Failed to save " + e.getMessage());
			saveSong.setStatusCode(HttpStatus.BAD_REQUEST.value());
			
			return saveSong;
		}
	}

	@Override
	public List<Song> getSongs(String type) {
		List<Song> songs = songRepository.findByLang(type);
		return songs;
	}

	@Override
	public Song getSongById(String id) {
		Optional<Song> song = songRepository.findById(id);
		return song.get();
	}

	@Override
	public List<Song> getSongsByTitle(String title) {
		List<Song> songs = songRepository.findByTitle(title);
		return songs;
	}

	@Override
	public List<Song> getAllSongs() {
		List<Song> songs = songRepository.findAll();
		return songs;
	}

}
