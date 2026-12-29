import { RowLink, RowList } from "@/components/extras/rows";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/site/link";
import { EMAIL, SOCIALS } from "@/components/site/nav";
import { Meta, Page, PixelHeading, Section } from "@/components/site/page";
import { RollText } from "@/components/text/roll-text";
import { CopyButton } from "@/components/ui/copy-button";

export default function ContactPageClient() {
  return (
    <Page className="flex flex-col gap-16 lg:gap-12">
      <section aria-labelledby="contact-title" className="flex max-w-2xl flex-col gap-8">
        <header className="rise flex flex-col gap-3">
          <div className="flex items-baseline gap-2.5">
            <Meta>01</Meta>
            <PixelHeading as="h1" id="contact-title" className="text-4xl">
              contact.
            </PixelHeading>
          </div>
          <p className="text-base text-muted-foreground text-pretty">Email is the quickest way to reach me.</p>
        </header>

        <div className="rise flex flex-wrap items-center gap-3 rounded-xl border border-border p-4 [--i:1]">
          <Icon name="mail" className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate font-medium max-sm:basis-[calc(100%-2rem)] text-foreground">
            {EMAIL}
          </span>
          <CopyButton text={EMAIL} label="Copy" copiedLabel="Copied" />
          <ButtonLink href={`mailto:${EMAIL}`} variant="default" size="sm" className="group/roll">
            <RollText text="Write an email" groupHover size="sm" />
          </ButtonLink>
        </div>
      </section>

      <Section id="socials" title="socials." number={2} description="Where else to find me." index={2}>
        <RowList className="grid max-w-2xl gap-x-4 sm:grid-cols-2">
          {SOCIALS.map((s) => (
            <RowLink key={s.href} href={s.href} icon={s.icon} aria-label={`${s.label}, ${s.handle}`}>
              <span className="text-foreground">{s.handle}</span>
            </RowLink>
          ))}
          <RowLink href={`mailto:${EMAIL}`} icon="mail" aria-label={`Email, ${EMAIL}`}>
            <span className="text-foreground">{EMAIL}</span>
          </RowLink>
        </RowList>
      </Section>
    </Page>
  );
}
