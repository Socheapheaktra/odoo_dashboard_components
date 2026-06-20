/** @odoo-module **/

import { registry } from "@web/core/registry";

export const crmDashboardService = {
    dependencies: ["orm"],

    start(env, { orm }) {
        return {
            // Get SUM of Total Revenue Grouped by Stage
            async getRevenueByStage() {
                const result = await orm.readGroup(
                    "crm.lead",
                    [],
                    ["stage_id", "expected_revenue:sum"],
                    ["stage_id"],
                );

                const mapped_result = result.map((r) => ({
                    stage: r.stage_id[1] || "Undefined",
                    revenue: r.expected_revenue,
                }));

                console.log("getRevenueByStage: ", mapped_result);

                return mapped_result;
            },

            // Get Total Lead Count
            async getTotalLeads() {
                return await orm.searchCount("crm.lead", []);
            },

            // Get Open Leads (active = true)
            async getOpenLeads() {
                return await orm.searchCount("crm.lead", [["active", "=", true]]);
            },

            // Get Won Leads (probability = 100)
            async getWonLeads() {
                return await orm.searchCount("crm.lead", [["probability", "=", 100]]);
            },

            // Get Expected Revenue (Sum of expected revenue from all stages)
            async getExpectedRevenue() {
                const result = await orm.readGroup(
                    "crm.lead",
                    [],
                    ["expected_revenue:sum"],
                    [],
                );
                console.log("getExpectedRevenue: ", result[0])
                return result[0].expected_revenue;
            },
        }
    },
};

registry.category("services").add("crm_dashboard", crmDashboardService);