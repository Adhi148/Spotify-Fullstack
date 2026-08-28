package com.spotifyBE.Backend.service.serviceImplementation;

import java.util.List;
import java.util.Optional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import com.spotifyBE.Backend.entity.Playlist;
import com.spotifyBE.Backend.payload.PlayListDto;
import com.spotifyBE.Backend.payload.ResponseDto;
import com.spotifyBE.Backend.repository.PlayListRepository;
import com.spotifyBE.Backend.service.PlayListService;

@Service
public class PlayListServiceImplementation implements PlayListService
{
	
	@Autowired
	private PlayListRepository playListRepository;
	
	@Autowired
	private ModelMapper modelMapper;

	@Override
	public ResponseDto createPlayList(PlayListDto playListDto) 
	{
		
		ResponseDto responseDto = new ResponseDto();
		try {
			Playlist playlist = modelMapper.map(playListDto, Playlist.class);
			playListRepository.save(playlist);
			responseDto.setMessage("Playlist Created Successfully");
			responseDto.setStatusCode(HttpStatus.OK.value());
			return responseDto;
		} catch (Exception e) {
			responseDto.setError("Filed to create playlist " + e.getMessage());
			responseDto.setStatusCode(HttpStatus.BAD_REQUEST.value());
			return responseDto;
		}

	}

	@Override
	public List<Playlist> getPlayLists() {
		List<Playlist> playlists = playListRepository.findAll();
		return playlists;
	}

	@Override
	public Playlist getPlaylistById(String id) {
		return playListRepository.findById(id).orElseThrow(() -> new UsernameNotFoundException("Playlist Not Found"));
	}

	@Override
	public ResponseDto updatePlaylist(PlayListDto playListDto) {
		Playlist playlist = getPlaylistById(playListDto.getId());
		ResponseDto responseDto = new ResponseDto();
		if(playlist.getId().isEmpty()) {
			responseDto.setError("Playlist not found");
			responseDto.setStatusCode(HttpStatus.BAD_REQUEST.value());
			return responseDto;
		}
		try {
			playlist.setPlaylistName(playListDto.getPlaylistName());
			playlist.setPlaylistType(playListDto.isPlaylistType());
			playlist.setSong(playListDto.getSong());
			playlist.setCreatedBy(playListDto.getCreatedBy());
			playListRepository.save(playlist);
			responseDto.setMessage("Playlist Updated");
			responseDto.setStatusCode(HttpStatus.OK.value());
			return responseDto;
		} catch (Exception e) {
			responseDto.setError("Failed to update playlist");
			responseDto.setStatusCode(HttpStatus.BAD_REQUEST.value());
			return responseDto;
		}

	}

}
