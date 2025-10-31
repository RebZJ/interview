Choices made/thought process. 


Really quickly vibe coded the frontend. Not much to say, loading it in with by extending the comments section. Ideally should have pagination as not to run out of memory for large apps. THat's about it. User enters username and content and it's displayed right there. 


For the backend. 

I decided to create a comments service. Ideally as it should be managed by another table and linked with a foreign key on event_id. 
(Otherwise, we've just be loading up a JSON column which would hit a limit at some point for storage, it's like 10mb on postgres I think). 



To be extended -> full CRUD, persistence layer, telemetry, better error handling.

Data stucture defined in domain/comment, in case we want to append more fields to it like images/gifs and what not. 





Other choices:

Using uv as the package manager, quick and easy to set up. Used gunicorn --reload for hot reloading. 
bun for js runtime. 
