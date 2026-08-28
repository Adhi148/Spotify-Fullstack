package com.spotifyBE.Backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spotifyBE.Backend.entity.Song;

public interface SongRepository extends JpaRepository<Song, String> 
{
	List<Song> findByLang(String lang);
	List<Song> findByTitle(String titile);
}