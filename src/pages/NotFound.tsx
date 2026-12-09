import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import { PageHeader, TextLink } from "@/components/editorial";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <PageHeader
        label="Error 404"
        title={
          <>
            Page <em className="font-light italic">not found</em>
          </>
        }
        intro={
          <>
            There is no page at{" "}
            <code className="break-all rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-base text-foreground">
              {location.pathname}
            </code>
            .
          </>
        }
      />
      <section className="shell mt-12">
        <div className="flex flex-wrap gap-x-8 gap-y-4 border-t pt-6">
          <TextLink to="/">Return to home</TextLink>
          <TextLink to="/publications">Publications</TextLink>
          <TextLink to="/contact">Contact</TextLink>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
