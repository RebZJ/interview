import abc
from typing import List

from py_interview.common.domain.comment import CommentDTO, Comment, comment_to_dto, new_comment
from py_interview.common.data_layer.comment_data_layer import CommentDataLayer
from py_interview.common.service.event_service import EventService


class CommentService(metaclass=abc.ABCMeta):

    @abc.abstractmethod
    def create_comment(self, event_id: str, content: str, username: str) -> CommentDTO:
        pass

    @abc.abstractmethod
    def update_comment(self, comment_id: str, content: str, username: str) -> CommentDTO:
        pass

    @abc.abstractmethod
    def list_comments(self, event_id: str) -> List[CommentDTO]:
        pass


class CommentServiceDefault(CommentService):

    def __init__(self, comment_data_layer: CommentDataLayer, event_service: EventService):
        # passing in both since we want to check on event.
        self._comment_data_layer = comment_data_layer
        self._event_service = event_service

    def create_comment(self, event_id: str, content: str, username: str) -> CommentDTO:
        # Check if event exists
        event = self._event_service.get_event(event_id)
        if event is None:
            raise ValueError(f"Event with id {event_id} does not exist")

        comment = self._comment_data_layer.create(
            new_comment(event_id=event_id, username=username, content=content)
        )
        if isinstance(comment, list):
            comment = comment[0]  # Should not happen
        return comment_to_dto(comment)

    def update_comment(self, comment_id: str, content: str, username: str) -> CommentDTO:
        comment = self._comment_data_layer.update(
            uqid=comment_id, attr={'content': content, 'username': username}
        )
        if comment is None:
            raise ValueError(f"Comment with id {comment_id} does not exist")
        return comment_to_dto(comment)

    def list_comments(self, event_id: str) -> List[CommentDTO]:
        comments = self._comment_data_layer.list(event_id=event_id)
        return [comment_to_dto(comment) for comment in comments]
