import dataclasses as dc
import json
from logging import getLogger
from uuid import uuid4
import falcon

from py_interview.common.service.comment_service import CommentService


class CommentResource:

    def __init__(self, comment_service: CommentService):
        self._comment_service = comment_service
        self._logger = getLogger(self.__module__)

    def on_get(self, req, resp):
        event_id = req.get_param('event_id')
        if not event_id:
            resp.status = falcon.HTTP_400
            resp.media = {'error': 'event_id query parameter required'}
            return

        comments = self._comment_service.list_comments(event_id)
        resp.status = falcon.HTTP_200
        resp.media = [dc.asdict(comment) for comment in comments]

    def on_post(self, req, resp):
        post_body = json.load(req.bounded_stream)
        event_id = post_body.get('event_id', None)
        username = post_body.get('username', None)
        content = post_body.get('content', None)

        if not event_id or not username or not content:
            resp.status = falcon.HTTP_400
            resp.media = {'error': 'event_id, username and content required'}
            return

        try:
            comment = self._comment_service.create_comment(
                event_id=event_id, username=username, content=content
            )
            resp.media = dc.asdict(comment)
            resp.status = falcon.HTTP_201
        except ValueError as e:
            resp.status = falcon.HTTP_400
            resp.media = {'error': str(e)}
