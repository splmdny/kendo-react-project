import { Link } from "react-router-dom";

import reactUrl from "./assets/react.svg";
import docsUrl from "./assets/documentation.svg";
import classroomUrl from "./assets/classroom.svg";
import designUrl from "./assets/design.svg";
import licenseUrl from "./assets/license.svg";

import {
  AppBar,
  AppBarSection,
  AppBarSpacer,
  Card,
  CardActions,
  CardBody,
  CardHeader,
  CardTitle
} from "@progress/kendo-react-layout";
import { Button } from "@progress/kendo-react-buttons";

export default function Home() {
  return (
    <>
      <AppBar position="top">
        <AppBarSection>KendoReact ❤️ Vite</AppBarSection>
        <AppBarSpacer />
        <AppBarSection>
          <Link to="/">
            <Button themeColor="primary" fillMode="flat" className="mr-1">Home</Button>
          </Link>
          <Link to="/grid/">
            <Button themeColor="primary" fillMode="flat">Grid</Button>
          </Link>
        </AppBarSection>
      </AppBar>

      <section className="relative py-8 px-8 mx-auto">
        <img src={reactUrl} alt="React Logo" className="absolute right-0 -top-52 w-[889px] h-[788px] -z-10" />
        <div className="flex flex-col my-12">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-[84px] font-light leading-tight lg:leading-[100px] m-0">Welcome to KendoReact</h1>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-light leading-8 lg:leading-[50px] m-0">Comprehensive React UI Component Library</h3>

          <div className="mt-3">
            <Button themeColor="primary" className="mr-2">
              <a href="https://www.telerik.com/kendo-react-ui" target="_blank">Try KendoReact</a>
            </Button>
            <Button themeColor="secondary" fillMode="solid">
              <a href="https://vitejs.dev/" target="_blank">More about Vite</a>
            </Button>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 dark:bg-gray-800 mx-auto text-left py-6 px-6 pl-12">
        <div className="mx-auto max-w-6xl">
          <h5 className="text-2xl font-normal leading-10 m-0 ml-2">Get started</h5>
          <div className="ml-2">Edit home page at <code className="px-1 bg-gray-100 dark:bg-gray-700 rounded">src/Home.tsx</code> or set up data source at <code className="px-1 bg-gray-100 dark:bg-gray-700 rounded">src/grid/data.json</code></div>
        </div>
      </section>
      <section className="py-8 px-8 mx-auto">
        <div className="mx-auto max-w-6xl">
          <h5 className="text-2xl font-normal leading-10 m-0 ml-6 text-left">Highlights</h5>
          <div className="flex flex-wrap justify-center gap-6 mt-6">
            <Card>
              <CardHeader>
                <img src={docsUrl} alt="Documentation Logo" width={64} height={64} />
                <CardTitle>Documentation</CardTitle>
              </CardHeader>
              <CardBody>
                <p>
                  Unlock the full potential of our features! Check KendoReact Documentation for step-by-step guides and insights.
                </p>
              </CardBody>
              <CardActions>
                <Button themeColor="primary" fillMode="flat">
                  <a href="https://www.telerik.com/kendo-react-ui/components/" target="_blank">Learn more</a>
                </Button>
              </CardActions>
            </Card>

            <Card>
              <CardHeader>
                <img src={classroomUrl} alt="Virtual Classroom Logo" width={64} height={64} />
                <CardTitle>Virtual Classroom</CardTitle>
              </CardHeader>
              <CardBody>
                <p>
                  Need to quickly get started with KendoReact or just prefer video on-boarding materials we have Virtual Classroom for you.
                </p>
              </CardBody>
              <CardActions>
                <Button themeColor="primary" fillMode="flat">
                  <a href="https://rb.gy/w21cc8" target="_blank">Get Started</a>
                </Button>
              </CardActions>
            </Card>

            <Card>
              <CardHeader>
                <img src={designUrl} alt="Design System Logo" width={64} height={64} />
                <CardTitle>Design System</CardTitle>
              </CardHeader>
              <CardBody>
                <p>
                  Quickly apply harmonious and consistent styles to the components in your app with the Progress Design System.
                </p>
              </CardBody>
              <CardActions>
                <Button themeColor="primary" fillMode="flat">
                  <a href="https://www.telerik.com/design-system/docs/" target="_blank">Find your style</a>
                </Button>
              </CardActions>
            </Card>

            <Card>
              <CardHeader>
                <img src={licenseUrl} alt="License Logo" width={64} height={64} />

                <CardTitle>Activate your license</CardTitle>
              </CardHeader>
              <CardBody>
                <ul className="card-list">
                  <li>Flexible Licensing Policy</li>
                  <li>Maintenance & Support</li>
                  <li>Total Cost of Ownership</li>
                  <li>Enterprise-Ready Offerings</li>
                </ul>
              </CardBody>
              <CardActions>
                <Button themeColor="primary" fillMode="flat">
                  <a href="https://www.telerik.com/purchase.aspx?filter=web#individual-products" target="_blank">Learn more</a>
                </Button>
              </CardActions>
            </Card>
          </div>
        </div>
      </section>

      <footer className="py-4 border-t border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm text-center">
        <div>Copyright © 2024 Progress Software. All rights reserved.</div>
      </footer>
    </>
  )
}
