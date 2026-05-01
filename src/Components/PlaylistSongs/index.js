import {
  PLayListSongsContainer,
  MusicImage,
  MusicTitleContainer,
  MusicName,
  MusicCategory,
  MusicDuration,
  DeleteIcon,
  DeleteButton,
  TimeAndDeleteCon,
} from './styledComponents'

const PlaylistSongs = props => {
  const {playlistSongsDetails, onClickDeleteTrack} = props
  const {imageUrl, name, genre, duration, id} = playlistSongsDetails

  const onClickDelete = () => {
    onClickDeleteTrack(id)
  }
  return (
    <PLayListSongsContainer>
      <MusicImage src={imageUrl} alt="track" />
      <MusicTitleContainer>
        <MusicName>{name}</MusicName>
        <MusicCategory>{genre}</MusicCategory>
      </MusicTitleContainer>
      <TimeAndDeleteCon>
        <MusicDuration>{duration}</MusicDuration>
        <DeleteButton
          type="button"
          data-testid="delete"
          onClick={onClickDelete}
        >
          <DeleteIcon size={20} />
        </DeleteButton>
      </TimeAndDeleteCon>
    </PLayListSongsContainer>
  )
}

export default PlaylistSongs
