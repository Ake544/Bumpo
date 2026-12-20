"""Chat data models."""

from typing import TYPE_CHECKING

from sqlalchemy import Index
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.base import Base, CreatedAt, Id, UpdatedAt

if TYPE_CHECKING:
    from app.modules.pods.models import Pod


class Conversation(Base):
    """A conversation: either a Pod group chat or a DM."""

    pod_id: Mapped[Id | None] = mapped_column(nullable=True)
    type: Mapped[str] = mapped_column(nullable=False)  # pod|dm
    title: Mapped[str | None] = mapped_column(nullable=True)

    pod: Mapped['Pod'] = relationship('Pod', back_populates='conversation')
    members: Mapped[list['ConversationMember']] = relationship(
        'ConversationMember', back_populates='conversation', cascade='all, delete-orphan'
    )
    messages: Mapped[list['Message']] = relationship(
        'Message', back_populates='conversation', cascade='all, delete-orphan'
    )

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_conversations_pod_id', 'pod_id'),
        Index('ix_conversations_type', 'type'),
    )


class ConversationMember(Base):
    """A member of a conversation with last_read_message_id."""

    conversation_id: Mapped[Id]
    user_id: Mapped[Id]
    last_read_message_id: Mapped[Id | None] = mapped_column(nullable=True)

    conversation: Mapped[Conversation] = relationship('Conversation', back_populates='members')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_conversation_members_conversation_id', 'conversation_id'),
        Index('ix_conversation_members_user_id', 'user_id'),
    )


class Message(Base):
    """A message in a conversation."""

    conversation_id: Mapped[Id]
    sender_id: Mapped[Id]
    client_msg_id: Mapped[str | None] = mapped_column(nullable=True)  # idempotency
    kind: Mapped[str] = mapped_column(nullable=False)  # text|system|announcement
    body: Mapped[str | None] = mapped_column(nullable=True)
    reply_to: Mapped[Id | None] = mapped_column(nullable=True)
    pinned: Mapped[bool] = mapped_column(default=False, nullable=False)

    conversation: Mapped[Conversation] = relationship('Conversation', back_populates='messages')

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_messages_conversation_id', 'conversation_id'),
        Index('ix_messages_client_msg_id', 'client_msg_id'),
        Index('ix_messages_created_at', 'created_at'),
    )


class MessageReaction(Base):
    """An emoji reaction on a message."""

    message_id: Mapped[Id]
    user_id: Mapped[Id]
    emoji: Mapped[str] = mapped_column(nullable=False)

    created_at: Mapped[CreatedAt]
    updated_at: Mapped[UpdatedAt]

    __table_args__ = (
        Index('ix_message_reactions_message_id', 'message_id'),
        Index('ix_message_reactions_user_id', 'user_id'),
    )
