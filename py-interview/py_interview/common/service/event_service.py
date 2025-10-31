import abc
from typing import List, Optional

from py_interview.common.data_layer.event_data_layer import EventDataLayer
from py_interview.common.domain.event import EventDTO, event_to_dto, new_event


class EventService(metaclass=abc.ABCMeta):
    @abc.abstractmethod
    def get_events(self) -> List[EventDTO]:
        pass

    @abc.abstractmethod
    def get_event(self, uqid: str) -> Optional[EventDTO]:
        pass

    @abc.abstractmethod
    def create_or_update_event(self, uqid: str, name: str, description: str,
                               img_link: str) -> EventDTO:
        pass

    @abc.abstractmethod
    def like_event(self, uqid: str) -> None:
        pass


class EventServiceDefault(EventService):

    def __init__(self, event_data_layer: EventDataLayer):
        self._event_data_layer = event_data_layer

    def get_events(self) -> List[EventDTO]:
        return [event_to_dto(event) for event in self._event_data_layer.list()]

    def get_event(self, uqid: str) -> Optional[EventDTO]:
        event = self._event_data_layer.get(uqid=uqid)
        return event_to_dto(event) if event else None

    def create_or_update_event(self, uqid: str, name: str, description: str,
                               img_link: str) -> EventDTO:
        if uqid is not None:
            event = self._event_data_layer.update(
                uqid=uqid, attr={'name': name, 'description': description,
                                 'img_link': img_link}
            )
            if event is None:
                raise ValueError(f"Event with uqid {uqid} does not exist")
        else:
            event = self._event_data_layer.create(
                new_event(name=name, description=description,
                          img_link=img_link, number_of_likes=0)
            )
            if isinstance(event, list):
                event = event[0]

        return event_to_dto(event)

    def like_event(self, uqid: str) -> None:
        event = self._event_data_layer.get(uqid=uqid)
        if event is None:
            raise ValueError(f"Event with uqid {uqid} does not exist")

        self._event_data_layer.update(
            uqid=uqid, attr={'number_of_likes': event.number_of_likes + 1}
        )
