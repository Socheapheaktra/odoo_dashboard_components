/** @odoo-module **/

import { registry } from "@web/core/registry";
import { memoize } from "@web/core/utils/functions";

export const crmStatisticsService = {
    dependencies: ["crm_dashboard"],

    start(env, { crm_dashboard }) {
        // memoize caches the Promise result, so repeated calls reuses it
        const loadStatistics = memoize(async () => {
            return {
                totalLeads: await crm_dashboard.getTotalLeads(),
                openLeads: await crm_dashboard.getOpenLeads(),
                wonLeads: await crm_dashboard.getWonLeads(),
                expectedRevenue: await crm_dashboard.getExpectedRevenue(),
                groupedRevenue: await crm_dashboard.getRevenueByStage(),
            }
        });

        return {
            loadStatistics,
        }
    },
}

registry.category("services").add("crm_statistics", crmStatisticsService);