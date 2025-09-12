from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

class StoryNodeLLM(BaseModel):
    content: str = Field(description="the main content of the story node")
    isEnding: bool = Field(description="whether this node is an ending node")
    isWinning: bool = Field(description="whether this ending is a winning ending node")
    options: Optional[List['StoryOptionLLM']] = Field(default=None, description="the list of options available at this node")

class StoryOptionLLM(BaseModel):
    text: str = Field(description="the text of the option shown to the user")
    nextNode: StoryNodeLLM = Field(description="the next node content and its options")

class StoryLLMResponse(BaseModel):
    title: str = Field(description="the title of the story")
    rootNode: StoryNodeLLM = Field(description="the root node of the story")

# Enable forward references
StoryNodeLLM.model_rebuild()
    