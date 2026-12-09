import { ImageFactorySchematic } from '@pulumi/talos';

export interface VMSpec {
    cpu: number
}
export interface NodeDefinition {
    address: string;
    hostname: string;
    role: 'controlplane' | 'worker';
    labels?: { [label: string]: string; };
    schematic: ImageFactorySchematic;

    vmSpec?: VMSpec;
}
