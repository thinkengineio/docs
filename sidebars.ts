import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  gettingStarted: [
    {
      type: 'category',
      label: 'ThinkEngine architecture',
      collapsed: false,
      items: [
        'getting-started/what-is-thinkengine',
        'getting-started/architecture',
        'getting-started/quick-start',
        'getting-started/authentication',
      ],
    },
  ],
  platform: [
    {
      type: 'category',
      label: 'Historical platform design',
      collapsed: false,
      items: [
        'platform/orchestration-architecture',
        'platform/observability-architecture',
        'platform/security-workflow-architecture',
        'platform/dashboard',
        'platform/soc',
        'platform/grc',
        'platform/code-security',
        'platform/incidents',
        'platform/mitre',
        'platform/sofia-ai',
      ],
    },
  ],
  sentinel: [
    {
      type: 'category',
      label: 'Sentinel host architecture',
      collapsed: false,
      items: [
        'sentinel/overview',
        'sentinel/architecture',
        'sentinel/sensor-data-flows',
        'sentinel/fleet-architecture',
        'sentinel/mcp-architecture',
        'sentinel/configuration',
        'sentinel/monitoring',
        'sentinel/investigate',
        'sentinel/security-scanning',
        'sentinel/remediation',
        'sentinel/fleet-mode',
        'sentinel/mcp-integration',
        'sentinel/attm',
        'sentinel/cli-reference',
        'sentinel/troubleshooting',
      ],
    },
  ],
  darius: [
    {
      type: 'category',
      label: 'Darius DAST',
      collapsed: false,
      items: [
        'darius/overview',
        'darius/architecture',
        'darius/cli-reference',
        'darius/scan-profiles',
      ],
    },
  ],
  sleuthgraph: [
    {
      type: 'category',
      label: 'SleuthGraph',
      collapsed: false,
      items: [
        'sleuthgraph/overview',
        'sleuthgraph/architecture',
        'sleuthgraph/data-flow',
        'sleuthgraph/controls',
      ],
    },
  ],
  integrations: [
    {
      type: 'category',
      label: 'Source Control',
      collapsed: false,
      items: [
        'integrations/github',
      ],
    },
    {
      type: 'category',
      label: 'Alert Destinations',
      collapsed: false,
      items: [
        'integrations/slack',
        'integrations/discord',
        'integrations/teams',
        'integrations/email',
        'integrations/webhooks',
      ],
    },
    {
      type: 'category',
      label: 'Ticketing',
      collapsed: false,
      items: [
        'integrations/jira',
      ],
    },
    {
      type: 'category',
      label: 'Cloud Providers',
      collapsed: false,
      items: [
        'integrations/aws',
        'integrations/azure',
        'integrations/gcp',
        'integrations/oci',
        'integrations/cloudflare',
      ],
    },
  ],
  downloads: [
    {
      type: 'category',
      label: 'Former distribution and release record',
      collapsed: false,
      items: [
        'downloads/sentinel-agent',
        'downloads/darius',
        'downloads/release-notes',
      ],
    },
  ],
  security: [
    {
      type: 'category',
      label: 'Security',
      collapsed: false,
      items: [
        'security',
      ],
    },
  ],
};

export default sidebars;
