
Utilisez MCP lorsqu’un host doit connecter un assistant à des capacités externes de façon cohérente. Cette leçon distingue les rôles de host, client et serveur avec un exemple sûr : rechercher en lecture seule des documents datés sur la connexion à partir d’un ticket synthétique.

## Distinguer les trois rôles

Le host est l’application avec laquelle la personne interagit ; il gère la conversation du modèle, la politique et une ou plusieurs connexions clientes MCP. Un client MCP est le composant protocolaire du host qui maintient une connexion à un serveur et échange des messages MCP. Le serveur MCP expose des capacités comme des tools, des resources ou des prompts. Il ne devient pas le host, et un tool ne s’exécute pas dans le client. Le [guide d’architecture MCP](https://modelcontextprotocol.io/docs/learn/architecture) explique cette séparation.

```mermaid
sequenceDiagram
  participant H as Host application
  participant C as MCP client
  participant S as MCP server
  H->>C: Provide approved task and policy
  C->>S: Initialize and negotiate capabilities
  S-->>C: Server information and capabilities
  C->>S: notifications/initialized
  C->>S: resources/read or tools/call
  S-->>C: Dated document result
  C-->>H: Return result for model context
```
Le host gère le parcours utilisateur, le client transporte le protocole et le serveur fournit la capacité en lecture seule.

## Garder l’exemple en lecture seule

Imaginez un serveur documentaire local qui expose une resource contenant les consignes produit et un tool de recherche limité aux documents autorisés. L’assistant peut utiliser le résultat pour rédiger une réponse sourcée, mais le serveur ne peut ni modifier les paramètres d’un compte ni envoyer la réponse. Une personne relit le brouillon et confirme tout changement conséquent dans l’interface produit habituelle. Limitez le serveur à la collection prévue et indiquez les sources qu’il peut consulter.

MCP possède un cycle de vie : le client et le serveur s’initialisent, négocient la version du protocole et leurs capacités, puis passent au fonctionnement normal après la notification initialized. La [spécification du cycle de vie](https://modelcontextprotocol.io/specification/2025-03-26/basic/lifecycle) décrit ces phases. Pour un processus local, le [quickstart serveur](https://modelcontextprotocol.io/quickstart/server) officiel présente la configuration côté serveur ; ne confondez pas les messages protocole avec les données applicatives ordinaires.

## Choisir et protéger le transport

L’entrée-sortie standard (stdio) convient à un host local qui lance un processus serveur ; elle évite d’ajouter un point d’accès réseau. Streamable HTTP convient à un serveur consulté sur HTTP et demande les protections d’un service réseau, notamment la validation de l’origine et l’authentification. Suivez la [spécification des transports](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports) et n’exposez pas un serveur local à distance uniquement pour simplifier l’intégration. Les journaux ne doivent pas passer dans le flux protocolaire stdio.

Point de vérification : identifiez le composant qui ouvre la connexion (le client), celui qui expose la capacité documentaire (le serveur) et celui qui applique la politique côté utilisateur (le host). Si les réponses ne sont pas claires, clarifiez les responsabilités avant d’ajouter un tool.

## À retenir

- Le host coordonne ; son client MCP communique avec chaque serveur.
- Le serveur expose des tools, resources ou prompts avec un périmètre défini.
- Commencez en lecture seule et protégez explicitement les transports réseau.
