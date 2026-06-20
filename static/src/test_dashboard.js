import { Component, onMounted, useState , onWillStart, useRef} from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";
import { loadJS,  loadCSS } from "@web/core/assets";


export class ModuleTree extends Component {
    static template = "biz_dependency_graph.ModuleTree";
    setup() {
        this.state = useState({
            modules: [],
            nodes: [],
            edges : [],
            filter: "",
        });
        this.orm = useService("orm")
        this.containerRef = useRef("module_graph_container");
        onWillStart(async () => {
            await Promise.all([loadJS("/biz_dependency_graph/static/src/lib/vis.js"), loadCSS("/biz_dependency_graph/static/src/lib/vis.css")])
        });

        onMounted(async () => {
            let result =  await this.getGraphData()
            console.log(result)

            let nodes = new vis.DataSet(result["nodes"]);
            let edges = new vis.DataSet(result["edges"]);
            const container = this.containerRef.el;
            const data = { nodes, edges };

            const options = {
                nodes: {
                    shape: 'box',
                    font: { color: '#333' }
                },
                edges: {
                    arrows: 'to',
                    color: '#aaa'
                },
                physics: {
                    enabled: false,
                    solver: "repulsion",
                    repulsion: {
                        nodeDistance: 400 // Put more distance between the nodes.
                    }
                },
                layout: {
                    hierarchical: {
                        direction: "Up-Down",
                        sortMethod: "directed",
                    },
                },
            };

            new vis.Network(container, data, options);
        });
    }
    async getGraphData() {
        const data = await this.orm.call(
            "technical.dependency",          // model
            "get_tree_data",   // method
            [],                     // args
            {
                "root": "hr_contract"
            }                      // kwargs
        );
        return data
    }
}
registry.category("actions").add("module_tree", ModuleTree);