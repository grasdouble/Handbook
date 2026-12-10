Choisir un modèle pour un assistant de support revient aussi à choisir où vont les tickets, qui maintient le service et ce que vous pourrez modifier ensuite. Dans l’IA, le mot « ouvert » recouvre plusieurs réalités ; fondez votre décision sur des droits et des responsabilités concrets, pas sur une étiquette.

## Les poids ouverts ne signifient pas automatiquement open source

Dans le logiciel traditionnel, **open source** a un sens défini. La [définition de l’Open Source Initiative](https://opensource.org/osd) inclut l’accès au code source et les droits de modification, de redistribution et de partage des logiciels dérivés. Un modèle de langage possède aussi des **poids** appris, c’est-à-dire des paramètres numériques qui encodent des régularités acquises pendant l’entraînement. Télécharger ces poids permet d’exécuter le modèle soi-même, mais ne fournit pas automatiquement les données d’entraînement, la recette complète d’entraînement ni les mêmes droits de modification et de redistribution.

C’est pourquoi **open-weight** est souvent plus précis. Par exemple, [l’annonce de Llama 3.1 par Meta](https://ai.meta.com/blog/meta-llama-3-1/) propose une famille de modèles téléchargeable ; vérifiez sa licence et ses conditions pour l’usage envisagé au lieu de supposer que le téléchargement garantit les droits open source de l’OSI. Une licence peut limiter l’usage commercial, la redistribution ou les modèles dérivés.

## Comparer les véritables frontières opérationnelles

Si l’assistant traite des tickets sensibles, une API hébergée envoie les prompts au service du fournisseur. C’est souvent le moyen le plus rapide de créer un prototype : des fournisseurs comme [OpenAI](https://platform.openai.com/docs/models) et [Anthropic](https://docs.anthropic.com/en/docs/about-claude/models/overview) gèrent le matériel d’inférence ; vous intégrez l’endpoint et payez selon leurs [tarifs](https://platform.openai.com/docs/pricing). Vérifiez la conservation, la journalisation, la région et l’utilisation des données propres au service ; le [guide des contrôles de données d’OpenAI](https://platform.openai.com/docs/guides/your-data) montre pourquoi ces détails comptent. Les conditions varient selon le produit et le compte.

Avec des poids ouverts, vous pouvez exécuter l’inférence dans une infrastructure sous votre contrôle, figer une version du modèle et décider où stocker les requêtes et les logs. Cela peut faciliter la confidentialité et la reproductibilité, mais ne rend pas automatiquement le système sécurisé ou privé. Votre équipe prend en charge les accès, les mises à jour, la supervision, le matériel, la disponibilité et l’évaluation de la qualité. Un modèle téléchargé peut également avoir des restrictions de licence.

Comparez le coût total, pas seulement la facture API au prix de « poids gratuits ». Un service hébergé demande peu de mise en place et sa facture évolue avec le volume. L’auto-hébergement ajoute le matériel ou la capacité cloud, l’ingénierie, la maintenance et le coût des ressources inutilisées ; il peut devenir intéressant si le volume reste élevé ou si le contrôle est impératif. Comparez les deux options sur les mêmes tickets et tenez compte de la latence, de la reprise après échec et de la charge de revue.

## Choisir selon un besoin précis

Commencez par une API hébergée lorsque la rapidité et un service géré priment et que les conditions de données conviennent. Envisagez des poids ouverts si vous pouvez nommer un besoin — comme un déploiement privé approuvé, une version figée ou un coût avantageux à volume soutenu — et financer son exploitation. Avant d’adopter un modèle, vérifiez sa licence, le périmètre des données et la qualité sur vos propres cas. « Open source » et « propriétaire » ne remplacent pas cette vérification.

## À retenir

- Des poids téléchargeables ne sont ni le code source, ni les données d’entraînement, ni une garantie de droits open source selon l’OSI.
- Une API hébergée réduit l’exploitation ; l’auto-hébergement donne plus de contrôle, mais transfère la maintenance et la sécurité à votre équipe.
- Décidez selon la licence, le périmètre des données, le coût total et la qualité mesurée pour votre tâche.
