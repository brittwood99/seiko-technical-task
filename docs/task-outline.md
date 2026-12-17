# seiko-technical-task

Technical task for Seiko Event / Software Engineering role

# spec intro
You are a Software Engineer for Seiko Sports Technologies. 
The Seiko team travels to many cities around the world for major events. 
Having up-to-date information about each city, including changing weather conditions, is important. Especially any critical weather warnings that could be a risk to life.

# task outline
Your task is to create a desktop, mobile or web application comprising of:

## A REST API 
 - returning city and country data
 - along with weather information. 

 Create a REST API that supports **CRUD operations** for a city and **combines weather and country information when searching**. It should support the following operations:

### Create a city 
the operation should create an entry in a **local SQL data store** and generate a **unique city ID**.

- Search by city name and the city ID for a full... Read to follow **typo??**
- Read the full city object
- Delete a city by the city ID.

- Update the following fields by city ID: 
-- Tourist rating  
-- Date established  
-- Estimated population 

The city object should contain at least the following fields: 

### City ID, City name, State, Country, 

### Tourist rating, Date established, Estimated population, 

### Three-digit ISO country code , Currency code , Latest Weather information

The create, update, and delete operations should take place against a local data store of your choice.
Use these resources for country and weather information:
REST Countries API: https://restcountries.com/#rest-countries 
OpenWeatherMap API: https://openweathermap.org/api

## A front end in a language of your choice 
- that allows a user to add, edit, and delete a city 
- and view the weather forecast for each city. 

The only non-functional requirement is to structure your code using **modern development practices.**

The UI is of your choice. You may choose a mobile app, desktop app or web app using a framework and technology stack that you prefer. 

It should show the user the information in the City data object for any city they wish to search for. 

You will be expected to talk through your REST API & UI and explain the choices you made, both to a non-technical user and to a technical user in relation to the codebase and structure. 

It is OK if the solution does not fully function.
You may choose to add optional features at your discretion 
You may choose to disagree with any of the specifications and submit your own idea & solution.
You are expected to use any tooling that you would use day to day in this role.