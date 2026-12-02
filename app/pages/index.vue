<script setup lang="ts">
definePageMeta({
  title: "Home",
  description:
    "Web developer with a passion for delivering the most usable, accessible, and beautiful interfaces imaginable!",
  icon: "lucide:house",
});

const site = useSiteConfig();

const title = toRef(() => `${site.name} ${site.separator} ${site.jobTitle}`);

useSeoMeta({ title, ogTitle: title, titleTemplate: null });

defineOgImage("Default", { title: site.name });
</script>

<template>
  <AppMain class="flex flex-col gap-8">
    <div class="flex flex-col gap-6">
      <AppMainHeader
        v-if="site.name"
        :title="site.name"
        intro="Hi, I'm"
        intro-class="rotate-3"
      />

      <p class="text-p">
        I'm a
        <strong class="uppercase">{{ site.jobTitle }}</strong>
        with <strong>15+ years</strong> of experience and a deep passion for
        delivering the most <strong>usable</strong>,
        <strong>accessible</strong>, and <strong>beautiful</strong> interfaces
        imaginable. Together we can make the web a better place for
        <span class="text-primary-gradient font-bold font-mono">everyone</span>!
      </p>
    </div>

    <NavigationMenuRoot as-child>
      <nav aria-label="Accounts">
        <NavigationMenuList
          class="text-2xl flex flex-balance gap-0.75em items-center 2xl:text-4xl sm:text-3xl"
        >
          <NavigationMenuItem v-for="account in ACCOUNTS" :key="account.url">
            <AppTooltip :content="account.title" side="bottom">
              <NavigationMenuLink as-child>
                <AppIconLink
                  rel="me"
                  :to="account.url"
                  :label="account.title"
                  :icon="account.icon"
                  class="focus:text-primary hover:text-primary"
                />
              </NavigationMenuLink>
            </AppTooltip>
          </NavigationMenuItem>
        </NavigationMenuList>
      </nav>
    </NavigationMenuRoot>

    <div
      class="text-sm text-neutral-400 animate-flip-in-x animate-delay-10s animate-backwards 2xl:text-lg sm:text-base"
    >
      Oh, and while I have you, here's a friendly reminder to be kind to
      yourself!
    </div>
  </AppMain>
</template>
