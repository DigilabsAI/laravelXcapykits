import { Checkbox } from '@/components/ui/checkbox';

interface RolePermissionSelectorProps {
    permissions: string[];
    selected: string[];
    onChange?: (permissions: string[]) => void;
    readOnly?: boolean;
}
export default function RolePermissionSelector({
    permissions,
    selected,
    onChange,
    readOnly
}: RolePermissionSelectorProps) {
    const groupedPermissions = Object.entries(
        permissions.reduce<Record<string, string[]>>((groups, permission) => {
            const [, resource = 'other'] = permission.split('.');

            const group = resource
                .replace(/-/g, ' ')
                .replace(/\b\w/g, (c) => c.toUpperCase());

            if (!groups[group]) {
                groups[group] = [];
            }

            groups[group].push(permission);

            return groups;
        }, {}),
    )
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([group, permissions]) => [
            group,
            permissions.sort((a, b) => a.localeCompare(b)),
        ] as const);

    function toggle(permission: string, checked: boolean) {
        if (!onChange) return;

        if (checked) {
            if (!selected.includes(permission)) {
                onChange([...selected, permission]);
            }
        } else {
            onChange(selected.filter((p) => p !== permission));
        }
    }

    return (
        <div className="space-y-8">
            {groupedPermissions.map(([group, permissions]) => (
                <div key={group} className="space-y-3">
                    <div className="border-b pb-2">
                        <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                            {group}
                        </h4>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {permissions.map((permission) => {
                            const checked = selected.includes(permission);

                            return (
                                <label
                                    key={permission}
                                    htmlFor={permission}
                                    className={`flex items-center gap-3 rounded-lg border p-3 ${readOnly ? 'bg-muted/20' : 'cursor-pointer transition-colors'
                                        }`}
                                >
                                    <Checkbox
                                        checked={checked}
                                        disabled={readOnly}
                                        onCheckedChange={(value) => {
                                            if (!readOnly) {
                                                toggle(permission, value === true);
                                            }
                                        }}
                                    />

                                    <span className="font-mono text-sm">
                                        {permission}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}