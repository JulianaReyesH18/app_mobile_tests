# Features

This folder contains the features of the React Native app separated into different directories.
Such as `auth`, `home`, `profile`, etc.

Each feature will contain its own files separated by Clean Architecture layers.

## data

This is the data layer, it is essentially responsible for implementing interfaces defined inside the domain layer. Usually, it contains data sources, that are actually just different API access services implementation. The data source can be local, like the SQLite DB, or remote like Firebase or some other 3rd party API. This layer also contains concrete models that are used inside different data sources.

## domain

This is the domain layer. This layer is agnostic of concrete implementations, it offers the interfaces that should be used across other layers and implemented usually inside the data layer. It has a definition of entities that are needed for a given feature. Also, it should offer repositories interfaces that can be programmed to. One of the most important thing this layer contains are useCases. They are consumed by the presentation layer and represent the most atomic units of repository usage.

## presentation

This layer is responsible for defining screens in JSX and components specific to the feature. If the components are going to be used across features they should be lifted up to the core folder. If the logic of the screen or component is too complex it should be moved to one of the hooks. Also, if hooks start to clutter appropriate design patterns should be chosen and put inside their own folder.
