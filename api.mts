
// export type Practice = {
//     total_count:        number;
//     incomplete_results: boolean;
//     items:              Item[];
// }

// export type Item = {
//     id:                           number;
//     node_id:                      string;
//     name:                         string;
//     full_name:                    string;
//     private:                      boolean;
//     owner:                        Owner;
//     html_url:                     string;
//     description:                  null | string;
//     fork:                         boolean;
//     url:                          string;
//     forks_url:                    string;
//     keys_url:                     string;
//     collaborators_url:            string;
//     teams_url:                    string;
//     hooks_url:                    string;
//     issue_events_url:             string;
//     events_url:                   string;
//     assignees_url:                string;
//     branches_url:                 string;
//     tags_url:                     string;
//     blobs_url:                    string;
//     git_tags_url:                 string;
//     git_refs_url:                 string;
//     trees_url:                    string;
//     statuses_url:                 string;
//     languages_url:                string;
//     stargazers_url:               string;
//     contributors_url:             string;
//     subscribers_url:              string;
//     subscription_url:             string;
//     commits_url:                  string;
//     git_commits_url:              string;
//     comments_url:                 string;
//     issue_comment_url:            string;
//     contents_url:                 string;
//     compare_url:                  string;
//     merges_url:                   string;
//     archive_url:                  string;
//     downloads_url:                string;
//     issues_url:                   string;
//     pulls_url:                    string;
//     milestones_url:               string;
//     notifications_url:            string;
//     labels_url:                   string;
//     releases_url:                 string;
//     deployments_url:              string;
//     created_at:                   Date;
//     updated_at:                   Date;
//     pushed_at:                    Date;
//     git_url:                      string;
//     ssh_url:                      string;
//     clone_url:                    string;
//     svn_url:                      string;
//     homepage:                     null | string;
//     size:                         number;
//     stargazers_count:             number;
//     watchers_count:               number;
//     language:                     Language | null;
//     has_issues:                   boolean;
//     has_projects:                 boolean;
//     has_downloads:                boolean;
//     has_wiki:                     boolean;
//     has_pages:                    boolean;
//     has_discussions:              boolean;
//     forks_count:                  number;
//     mirror_url:                   null;
//     archived:                     boolean;
//     disabled:                     boolean;
//     open_issues_count:            number;
//     license:                      License | null;
//     allow_forking:                boolean;
//     is_template:                  boolean;
//     web_commit_signoff_required:  boolean;
//     has_pull_requests:            boolean;
//     pull_request_creation_policy: PullRequestCreationPolicy;
//     topics:                       string[];
//     visibility:                   Visibility;
//     forks:                        number;
//     open_issues:                  number;
//     watchers:                     number;
//     default_branch:               DefaultBranch;
//     score:                        number;
// }

// export enum DefaultBranch {
//     Dev = "dev",
//     Develop = "develop",
//     Main = "main",
//     Master = "master",
// }

// export enum Language {
//     CSS = "CSS",
//     HTML = "HTML",
//     JavaScript = "JavaScript",
//     TypeScript = "TypeScript",
// }

// export type License = {
//     key:     string;
//     name:    string;
//     spdx_id: string;
//     url:     null | string;
//     node_id: string;
// }

// export type Owner = {
//     login:               string;
//     id:                  number;
//     node_id:             string;
//     avatar_url:          string;
//     gravatar_id:         string;
//     url:                 string;
//     html_url:            string;
//     followers_url:       string;
//     following_url:       string;
//     gists_url:           string;
//     starred_url:         string;
//     subscriptions_url:   string;
//     organizations_url:   string;
//     repos_url:           string;
//     events_url:          string;
//     received_events_url: string;
//     type:                Type;
//     user_view_type:      Visibility;
//     site_admin:          boolean;
// }

// export enum Type {
//     Organization = "Organization",
//     User = "User",
// }

// export enum Visibility {
//     Public = "public",
// }

// export enum PullRequestCreationPolicy {
//     All = "all",
// }

// const API_URL = 'https://api.github.com/search/repositories?q=javascript';

// const response = await fetch(API_URL);

// if (!response.ok) {
//     throw new Error('Request failed');
// }

// const data = await response.json() as Practice; //Ya con esto lo tienes tipado todo.

// data.items.map(repo => {
//     return {
//         name: repo.name,
//         id: repo.id,
//         url: repo.html_url,
//     }
// })

//Interfaces
// interface Hero {
//     id: string,
//     name: string,
//     age: number
// }

// const hero: Hero = {
//     id: '123e4567-e89b-12d3-a456-426614174000',
//     name: 'Superman',
//     age: 30
// }

//Interfaz dentro de una interface
// interface Producto {
//     id: number;
//     name: string;
//     price: number;
//     quantity: number;
//     description?: string; //Propiedad opcional
// }

// interface Zapato extends Producto {
//     size: number;
//     color: string;
// }

// interface CarritoCompra {
//     total: number;
//     productos: (Producto | Zapato)[];
// }

// //Primera manera con funciones
// interface CarritoOps {
//     add: (producto: Producto) => void;
//     remove: (id:number) => void;
//     clear: () => void;
// }
// //Segunda
// interface CarritoOps1 {
//     add(producto: Producto): void;
//     remove(id: number): void;
//     clear(): void;
// }

// const carrito: CarritoCompra = {
//     total: 20,
//     productos: [
//         {
//             id: 1,
//             name: 'Laptop',
//             price: 999.99,
//             quantity: 1,
//             description: 'Una laptop potente para tus necesidades diarias.',
//             size: 42,
//             color: 'blanco'
//         }
//     ]
// }

// function mostrarLong(objeto: number | string) {
//     if (typeof objeto === 'string') { //NARROWING
//         console.log(`La longitud de la cadena es: ${objeto.length}`);
//         return objeto
//     }
// }
// mostrarLong("2");

// interface Mario {
//     name: string,
//     saltar: () => void
// }

// interface Sonic {
//     name: string,
//     correr: () => void
// }

// type Personaje = Mario | Sonic;

// //type guard
// //Dejas dicho lo siguiente "Dejame comprobar si el personaje es Sonic"
// //"Y esta funcion determina si es sonic o no."
// function checkIsSonic(personaje: Personaje): personaje is Sonic {
//     return (personaje as Sonic).correr !== undefined;
// }
// //type guard

// function jugar(personaje: Personaje) {
//     if (checkIsSonic(personaje)) {
//         personaje.correr();
//         return;
//     }
//     personaje.saltar();
//     return;
// }

//instaceof
import { IAvenger } from "./types";
class Avenger implements IAvenger {

    constructor(public name: string, public powerScore: number) {
        this.name = name,
        this.powerScore = powerScore
    }

    get fullName() {
        return `Avenger: ${this.name}, de poder ${this.powerScore}`;
    }

    set power(newPower: number) {
        if(newPower <= 100) {
            this.powerScore = newPower;
        } else {
            throw new Error('El poder no puede ser mayor a 100');
        }
    }
}

const avengers = new Avenger('Hulk', 90);
avengers.power = 95;