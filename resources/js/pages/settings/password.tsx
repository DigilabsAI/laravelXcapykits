"use client";

import { ShieldEllipsis, X } from 'lucide-react';
import {
    Field,
    FieldContent,
    FieldError,
    FieldLabel,
} from '@/components/ui/field';

import {
    InputGroup,
    InputGroupInput,
} from '@/components/ui/input-group';

import { useState } from 'react';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { FormEventHandler, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Password() {
    const [showPasswordChangeForm, setShowPasswordChangeForm] = useState(false);

    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();

                toast.success('Password updated successfully.');
            },
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <form onSubmit={updatePassword} className="space-y-6">
            <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/30 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center ">
                    <div className="flex size-12 lg:size-10 shrink-0 items-center justify-center rounded-md border border-border  bg-muted/90">
                        <ShieldEllipsis className="size-6" />
                    </div>

                    <div className="text-center lg:text-left">
                        <h3 className="text-base font-medium">Password</h3>
                        <p className="text-sm text-muted-foreground max-w-62.5 md:max-w-full text-wrap">
                            Change your account password.
                        </p>
                    </div>
                </div>
                <Button
                    type="button"
                    variant={showPasswordChangeForm ? "secondary" : "outline"}
                    onClick={() =>
                        setShowPasswordChangeForm((prev) => !prev)
                    }
                >
                    {showPasswordChangeForm ? (
                        <>
                            <X className="size-4" />
                            Cancel
                        </>
                    ) : (
                        <>
                            Change Password
                        </>
                    )}
                </Button>
            </div>
            {
                showPasswordChangeForm && (
                    <div className="flex flex-col gap-4 rounded-lg border bg-muted/30 p-4">
                        <Field>
                            <FieldLabel htmlFor="current_password">
                                Current Password
                            </FieldLabel>
                            <FieldContent>
                                <InputGroup>
                                    <InputGroupInput
                                        id="current_password"
                                        ref={currentPasswordInput}
                                        type="password"
                                        placeholder="Enter your current password"
                                        autoComplete="current-password"
                                        value={data.current_password}
                                        onChange={(e) =>
                                            setData(
                                                'current_password',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </InputGroup>
                                <FieldError>
                                    {errors.current_password}
                                </FieldError>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="password">
                                New Password
                            </FieldLabel>
                            <FieldContent>
                                <InputGroup>
                                    <InputGroupInput
                                        id="password"
                                        ref={passwordInput}
                                        type="password"
                                        placeholder="Enter new password"
                                        autoComplete="new-password"
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                    />
                                </InputGroup>

                                <FieldError>{errors.password}</FieldError>
                            </FieldContent>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="password_confirmation">
                                Confirm Password
                            </FieldLabel>
                            <FieldContent>
                                <InputGroup>
                                    <InputGroupInput
                                        id="password_confirmation"
                                        type="password"
                                        placeholder="Confirm new password"
                                        autoComplete="new-password"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </InputGroup>
                                <FieldError>
                                    {errors.password_confirmation}
                                </FieldError>
                            </FieldContent>
                        </Field>

                        <div className="flex items-center gap-4">
                            <Button
                                type="submit"
                                className="w-full sm:w-auto"
                                disabled={processing}
                            >
                                Save password
                            </Button>

                            <Transition
                                show={recentlySuccessful}
                                enter="transition ease-in-out"
                                enterFrom="opacity-0"
                                leave="transition ease-in-out"
                                leaveTo="opacity-0"
                            >
                                <p className="text-sm text-muted-foreground">
                                    Saved
                                </p>
                            </Transition>
                        </div>
                    </div>
                )
            }
        </form >
    );
}
