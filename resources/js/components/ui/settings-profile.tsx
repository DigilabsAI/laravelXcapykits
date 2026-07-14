"use client";

import { Camera, Loader2, Save, TrashIcon, UploadIcon, UserIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import DeleteUser from "../delete-user";
import Password from "@/pages/settings/password";
import { usePage, useForm, Link } from "@inertiajs/react";
import { type SharedData } from '@/types';
import { toast } from "sonner";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

interface ProfileForm {
  fullname: string;
  location: string;
  mobile_number: string;
  alternative_email: string;
  avatar: File | null;
  remove_avatar: boolean,
}

export default function SettingsProfile() {
  const { auth } = usePage<SharedData>().props;
  const { flash } = usePage<{ flash: { message?: string } }>().props;

  useEffect(() => {
    if (flash.message) {
      toast.success(flash.message);
    }
  }, [flash.message]);

  const {
    data,
    setData,
    post,
    processing,
    errors,
    reset,
  } = useForm<ProfileForm>({
    fullname: auth.user.profile?.fullname ?? "",
    location: auth.user.profile?.location ?? "",
    mobile_number: auth.user.profile?.mobile_number ?? "",
    alternative_email: auth.user.profile?.alternative_email ?? "",
    avatar: null as File | null,
    remove_avatar: false,
  });

  const [avatarPreview, setAvatarPreview] = useState<string | null>(() => {
    const p = auth.user.profile;
    if (!p) return null;
    if (p.avatar_url) return '/storage/' + p.avatar_url;
    return p.avatar ?? null;
  });

  const [avatarErrors, setAvatarErrors] = useState<Record<string, string>>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarSelect = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        setAvatarErrors({ avatar: "Please select an image file." });
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setAvatarErrors({ avatar: "Image size must be less than 5 MB." });
        return;
      }

      setAvatarErrors({});

      // Store the file in the Inertia form
      setData("avatar", file);

      // Show a local preview
      const preview = URL.createObjectURL(file);
      setAvatarPreview(preview);
    },
    [setData]
  );

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarRemove = () => {
    setData('avatar', null);
    setData('remove_avatar', true);
    setAvatarPreview(null);
    setAvatarErrors({});

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const file = e.dataTransfer.files?.[0];

      if (file) {
        handleAvatarSelect(file);
      }
    },
    [handleAvatarSelect]
  );

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      if (file) {
        handleAvatarSelect(file);
      }
    },
    [handleAvatarSelect]
  );


  const handleSave = () => {

    post(route("profile.update"), {
      preserveScroll: true,
      forceFormData: true,
      onSuccess: () => {
        reset('avatar');
      },
    });
  };

  return (
    <div className="min-h-svh bg-background text-foreground ">
      <Card className="w-full shadow-xs mx-auto max-w-3xl p-4 gap-2 rounded-md border-border border">
        <CardHeader className="my-4">
          <CardTitle className="wrap-break-word">Profile Settings</CardTitle>
          <CardDescription className="wrap-break-word">
            Manage your profile information and avatar
          </CardDescription>
          <CardAction className="flex shrink-0 gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={route("profile.show", auth.user.username)}>
                    <Button className="gap-2" variant={'outline'} disabled={processing}>
                      <UserIcon className="size-4" />
                      <span className="whitespace-nowrap hidden sm:inline">View Profile</span>
                    </Button>
                  </Link>
                </TooltipTrigger>

                <TooltipContent className="sm:hidden">
                  View Profile
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    className="w-full sm:w-auto"
                    disabled={processing}
                    onClick={handleSave}
                    type="button"
                  >
                    {processing ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        <span className="whitespace-nowrap hidden sm:inline">Saving…</span>
                      </>
                    ) : (
                      <>
                        <Save className="size-4" />
                        <span className="whitespace-nowrap hidden sm:inline">Save Changes</span>
                      </>
                    )}
                  </Button>
                </TooltipTrigger>

                <TooltipContent className="sm:hidden">
                  {processing ? "Saving..." : "Save Changes"}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardAction>
        </CardHeader>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4">
            <Separator />
            {/* Avatar Upload */}
            <div className="flex flex-col gap-4">
              <FieldLabel>Profile Picture</FieldLabel>
              <div className="flex gap-4 flex-row items-center">
                <div
                  className={cn(
                    "relative flex size-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-muted bg-muted/30 transition-colors hover:border-primary/50"
                  )}
                  onClick={handleAvatarClick}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  {avatarPreview ? (
                    <>
                      <img
                        alt="Profile avatar"
                        className="object-cover"
                        src={avatarPreview}
                      />
                    </>
                  ) : (
                    <Camera className="size-8 text-muted-foreground" />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex gap-2 items-center flex-wrap">
                    <Button
                      size={'sm'}
                      onClick={handleAvatarClick}
                      type="button"
                      variant="outline"
                    >
                      <UploadIcon className="size-4" />
                      {avatarPreview ? "Change " : "Upload "}
                    </Button>
                    {avatarPreview && (
                      <Button
                        className="text-destructive border-destructive/50 hover:bg-destructive transition-colors"
                        size={'sm'}
                        onClick={handleAvatarRemove}
                        type="button"
                        variant="outline"
                      >
                        <TrashIcon className="size-4" />
                      </Button>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs">
                    Recommended: 400×400 PNG, JPG, or SVG.
                  </p>
                  {avatarErrors.avatar && (
                    <p className="text-destructive text-xs">
                      {avatarErrors.avatar}
                    </p>
                  )}
                </div>
                <input
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileInputChange}
                  ref={fileInputRef}
                  type="file"
                />
              </div>
            </div>

            <Separator />

            {/* Basic Information */}
            <div className="flex flex-col gap-6">
              <FieldLabel className="text-muted-foreground text-sm">Basic Information</FieldLabel>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="username">
                    Username
                  </FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="username"
                        disabled
                        placeholder="John_Doe_123"
                        value={auth.user.username}
                      />
                    </InputGroup>
                  </FieldContent>
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">
                    Email
                  </FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="email"
                        disabled
                        placeholder="example@gmail.com"
                        value={auth.user.email}
                      />
                    </InputGroup>
                  </FieldContent>
                </Field>

                <Field>
                  <FieldLabel htmlFor="fullname">
                    Fullname <span className="text-destructive">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="fullname"
                        value={data.fullname}
                        onChange={(e) => setData("fullname", e.target.value)}
                        placeholder="John Doe"
                      />
                    </InputGroup>
                    {errors.fullname && <FieldError>{errors.fullname}</FieldError>}
                  </FieldContent>
                </Field>

                <Field>
                  <FieldLabel htmlFor="location">Location</FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="location"
                        value={data.location}
                        onChange={(e) => setData("location", e.target.value)}
                        placeholder="New York City, USA"
                      />
                    </InputGroup>
                    {errors.location && <FieldError>{errors.location}</FieldError>}
                  </FieldContent>
                </Field>
              </div>
            </div>

            <Separator />

            {/* Other Contacts Info */}
            <div className="flex flex-col gap-6">
              <FieldLabel className="text-muted-foreground text-sm">Other Contacts</FieldLabel>
              <div className="flex flex-col lg:flex-row gap-3">
                <Field>
                  <FieldLabel htmlFor="alternativeMobile">
                    Mobile Number <span className="text-destructive">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="alternativeMobile"
                        value={data.mobile_number}
                        onChange={(e) => setData("mobile_number", e.target.value)}
                        placeholder="+1 234 567 890"
                      />
                    </InputGroup>
                    {errors.mobile_number && <FieldError>{errors.mobile_number}</FieldError>}
                  </FieldContent>
                </Field>
                <Field>
                  <FieldLabel htmlFor="alternativeEmail">
                    Alternative Email <span className="text-destructive">*</span>
                  </FieldLabel>
                  <FieldContent>
                    <InputGroup>
                      <InputGroupInput
                        id="alternativeEmail"
                        value={data.alternative_email}
                        onChange={(e) => setData("alternative_email", e.target.value)}
                        placeholder="your.email2@example.com"
                      />
                    </InputGroup>
                    {errors.alternative_email && <FieldError>{errors.alternative_email}</FieldError>}
                  </FieldContent>
                </Field>
              </div>
            </div>
            <Separator />
            <FieldLabel>Security</FieldLabel>

            <Password />
            <div className="flex flex-col gap-4 rounded-lg border border-destructive/40 bg-destructive/3 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center ">
                <div className="flex size-12 lg:size-10 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive">
                  <TrashIcon className="size-6" />
                </div>

                <div className="text-center lg:text-left">
                  <h3 className="text-base font-medium">Delete account</h3>
                  <p className="text-sm text-muted-foreground max-w-62.5 md:max-w-full text-wrap">
                    Permanently remove your account and personal data.
                  </p>
                </div>
              </div>

              <div className="flex w-full justify-center lg:w-auto lg:justify-end">
                <DeleteUser />
              </div>
            </div>
          </div>
        </CardContent>
      </Card >
    </div >
  );
}
