import Queue from "../queue/queue_LL.js";


class Graph{

    constructor(){
        this.adjList = {};
    }

    // Add vertex
    addVertex(vertex) {
        if (!this.adjList[vertex]) {
            this.adjList[vertex] = [];
        }
    }

    // Add edge (undirected)
    addEdge(v1, v2) {
        this.addVertex(v1);
        this.addVertex(v2);

        this.adjList[v1].push(v2);
        this.adjList[v2].push(v1);
    }

    // Print graph
    print() {
        for (let vertex in this.adjList) {
            console.log(vertex + " -> " + this.adjList[vertex].join(", "));
        }
    }


    //Depth first search (DFS)
    depthFisrtTraversal(src){
        let visited = new Set();
        this.dfs(src,visited);
    }

    dfs(src,visited){

        console.log(src);
        visited.add(src);

        for(let neigh of this.adjList[src]){
            if(!visited.has(neigh)){
                this.dfs(neigh,visited);
            }
        }

    }


    //Breadth first Search (BFS)

    bfs(src){

        let visited = new Set();
        let q = new Queue();
        
        if(src){

            q.enQueue(src);
            visited.add(src);
            
            while(!q.isEmpty()){

                let top = q.deQueue();
                console.log(top);
                
                for(let neigh of this.adjList[top]){

                    if(!visited.has(neigh)){
                        q.enQueue(neigh);
                        visited.add(neigh);
                    }
                }


            }
        }
    }
}

let g = new Graph();

g.addEdge(1, 2);
g.addEdge(1, 3);
g.addEdge(2, 4);
g.addEdge(3, 5);
g.print();
g.bfs(1);