import type { Schema, Struct } from '@strapi/strapi';

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_tokens';
  info: {
    description: '';
    displayName: 'Api Token';
    name: 'Api Token';
    pluralName: 'api-tokens';
    singularName: 'api-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    adminPermissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::permission'
    >;
    adminUserOwner: Schema.Attribute.Relation<'manyToOne', 'admin::user'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    kind: Schema.Attribute.Enumeration<['content-api', 'admin']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'content-api'>;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<['read-only', 'full-access', 'custom']> &
      Schema.Attribute.DefaultTo<'read-only'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_api_token_permissions';
  info: {
    description: '';
    displayName: 'API Token Permission';
    name: 'API Token Permission';
    pluralName: 'api-token-permissions';
    singularName: 'api-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::api-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminAuditLog extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_audit_logs';
  info: {
    displayName: 'Audit Log';
    pluralName: 'audit-logs';
    singularName: 'audit-log';
  };
  options: {
    draftAndPublish: false;
    timestamps: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    date: Schema.Attribute.DateTime & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::audit-log'> &
      Schema.Attribute.Private;
    payload: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    user: Schema.Attribute.Relation<'oneToOne', 'admin::user'>;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: 'admin_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'Permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    apiToken: Schema.Attribute.Relation<'manyToOne', 'admin::api-token'>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::permission'> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<'manyToOne', 'admin::role'>;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: 'admin_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'Role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::role'> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<'oneToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<'manyToMany', 'admin::user'>;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_sessions';
  info: {
    description: 'Session Manager storage';
    displayName: 'Session';
    name: 'Session';
    pluralName: 'sessions';
    singularName: 'session';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::session'> &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON & Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_tokens';
  info: {
    description: '';
    displayName: 'Transfer Token';
    name: 'Transfer Token';
    pluralName: 'transfer-tokens';
    singularName: 'transfer-token';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<''>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_transfer_token_permissions';
  info: {
    description: '';
    displayName: 'Transfer Token Permission';
    name: 'Transfer Token Permission';
    pluralName: 'transfer-token-permissions';
    singularName: 'transfer-token-permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'admin::transfer-token-permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<'manyToOne', 'admin::transfer-token'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: 'admin_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'User';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    apiTokens: Schema.Attribute.Relation<'oneToMany', 'admin::api-token'> &
      Schema.Attribute.Private;
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<'oneToMany', 'admin::user'> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordTokenExpiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<'manyToMany', 'admin::role'> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiPagePage extends Struct.CollectionTypeSchema {
  collectionName: 'pages';
  info: {
    description: '';
    displayName: 'Pages';
    pluralName: 'pages';
    singularName: 'page';
  };
  options: {
    draftAndPublish: true;
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
    'littlebox-strapi-suite': {
      tabs: [
        {
          id: 'muxgqu0jlaxffg';
          name: 'Hero';
          template: 'default';
        },
        {
          id: 'muxgqy5ieodass';
          name: 'Content';
          template: 'home';
        },
      ];
    };
  };
  attributes: {
    body: Schema.Attribute.Blocks &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
        'littlebox-strapi-suite': {
          required: true;
          tab: 'muxgqy5ieodass';
        };
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    heroTitle: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
        'littlebox-strapi-suite': {
          required: true;
          tab: 'muxgqu0jlaxffg';
        };
      }>;
    homeNote: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
        'littlebox-strapi-suite': {
          required: true;
          template: 'home';
        };
      }>;
    locale: Schema.Attribute.String;
    localizations: Schema.Attribute.Relation<'oneToMany', 'api::page.page'>;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<'shared.seo', false> &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    slug: Schema.Attribute.UID<
      undefined,
      {
        targetField: 'title';
      }
    > &
      Schema.Attribute.CustomField<
        'plugin::littlebox-strapi-suite.ltbslug',
        {
          targetField: 'title';
        }
      > &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_releases';
  info: {
    displayName: 'Release';
    pluralName: 'releases';
    singularName: 'release';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    failureReason: Schema.Attribute.Enumeration<
      ['missed_schedule', 'failed_before_upgrade']
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releaseCondition: Schema.Attribute.Enumeration<
      ['all_or_nothing', 'allow_partial']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'all_or_nothing'>;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['ready', 'blocked', 'failed', 'done', 'partial', 'empty']
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    totalPublishedEntries: Schema.Attribute.Integer;
    totalSkippedEntries: Schema.Attribute.Integer;
    totalUnpublishedEntries: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_release_actions';
  info: {
    displayName: 'Release Action';
    pluralName: 'release-actions';
    singularName: 'release-action';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::content-releases.release-action'
    > &
      Schema.Attribute.Private;
    outcome: Schema.Attribute.Enumeration<
      [
        'published',
        'unpublished',
        'skipped_invalid',
        'skipped_not_approved',
        'skipped_error',
        'skipped_held',
        'skipped_missed',
      ]
    >;
    publishedAt: Schema.Attribute.DateTime;
    reason: Schema.Attribute.JSON;
    release: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::content-releases.release'
    >;
    type: Schema.Attribute.Enumeration<['publish', 'unpublish']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: 'i18n_locale';
  info: {
    collectionName: 'locales';
    description: '';
    displayName: 'Locale';
    pluralName: 'locales';
    singularName: 'locale';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::i18n.locale'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStAppSetting
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_app_setting';
  info: {
    description: 'Model for managing Littlebox Strapi Suite plugins settings';
    displayName: 'Littlebox Strapi Suite - Settings';
    pluralName: 'ltb-st-app-settings';
    singularName: 'ltb-st-app-setting';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-app-setting'
    > &
      Schema.Attribute.Private;
    module: Schema.Attribute.String;
    property: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    value: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleAttributeItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_attribute_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Attribute';
    displayName: 'Littlebox Strapi Suite - Attribute';
    pluralName: 'ltb-st-module-attribute-items';
    singularName: 'ltb-st-module-attribute-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    contentId: Schema.Attribute.String;
    contentModel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    frequency: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-attribute-item'
    > &
      Schema.Attribute.Private;
    parentContentId: Schema.Attribute.String;
    parentContentModel: Schema.Attribute.String;
    priority: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    state: Schema.Attribute.String;
    templateId: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleDuplicateRun
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_duplicate_runs';
  info: {
    description: 'Model for managing Littlebox Strapi Suite content duplication runs';
    displayName: 'Littlebox Strapi Suite - Duplicate Run';
    pluralName: 'ltb-st-module-duplicate-runs';
    singularName: 'ltb-st-module-duplicate-run';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    aiErrors: Schema.Attribute.JSON;
    counts: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    failures: Schema.Attribute.JSON;
    finishedAt: Schema.Attribute.DateTime;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-duplicate-run'
    > &
      Schema.Attribute.Private;
    options: Schema.Attribute.JSON;
    progress: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    sourceLocale: Schema.Attribute.String;
    startedAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    status: Schema.Attribute.Enumeration<
      ['RUNNING', 'SUCCESS', 'FAILED', 'INTERRUPTED']
    > &
      Schema.Attribute.DefaultTo<'RUNNING'>;
    targetLocale: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String;
    userName: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceAuditLog
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_audit_logs';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Audit Log';
    displayName: 'Littlebox Strapi Suite - Ecommerce Audit Log';
    pluralName: 'ltb-st-module-ecommerce-audit-logs';
    singularName: 'ltb-st-module-ecommerce-audit-log';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    area: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    details: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-audit-log'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    targetId: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCheckoutSession
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_checkout_sessions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Checkout Session';
    displayName: 'Littlebox Strapi Suite - E-commerce Checkout Session';
    pluralName: 'ltb-st-module-ecommerce-checkout-sessions';
    singularName: 'ltb-st-module-ecommerce-checkout-session';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    cart: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    emailVerification: Schema.Attribute.JSON;
    expiresAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    lastUsedAt: Schema.Attribute.DateTime;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-checkout-session'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<['ACTIVE', 'EXPIRED']> &
      Schema.Attribute.DefaultTo<'ACTIVE'>;
    tokenHash: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    verificationAttempts: Schema.Attribute.Integer &
      Schema.Attribute.DefaultTo<0>;
    verifiedEmail: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollection
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_collections';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Collection';
    displayName: 'Littlebox Strapi Suite - E-commerce Collection';
    pluralName: 'ltb-st-module-ecommerce-collections';
    singularName: 'ltb-st-module-ecommerce-collection';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    conditions: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection'
    > &
      Schema.Attribute.Private;
    match: Schema.Attribute.Enumeration<['ALL', 'ANY']> &
      Schema.Attribute.DefaultTo<'ALL'>;
    members: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    sortOrder: Schema.Attribute.Enumeration<
      [
        'MANUAL',
        'BEST_SELLING',
        'TITLE_ASC',
        'TITLE_DESC',
        'PRICE_ASC',
        'PRICE_DESC',
        'NEWEST',
        'OLDEST',
      ]
    >;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-translation'
    >;
    type: Schema.Attribute.Enumeration<['MANUAL', 'AUTOMATED']> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollectionProduct
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_collection_products';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Collection Product';
    displayName: 'Littlebox Strapi Suite - E-commerce Collection Product';
    pluralName: 'ltb-st-module-ecommerce-collection-products';
    singularName: 'ltb-st-module-ecommerce-collection-product';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    collection: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-product'
    > &
      Schema.Attribute.Private;
    position: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    product: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    uniqueKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollectionTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_collection_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Collection Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Collection Translation';
    pluralName: 'ltb-st-module-ecommerce-collection-translations';
    singularName: 'ltb-st-module-ecommerce-collection-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    collection: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-translation'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seoDescription: Schema.Attribute.String;
    seoTitle: Schema.Attribute.String;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCronRun
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_cron_runs';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Cron Run';
    displayName: 'Littlebox Strapi Suite - E-commerce Cron Run';
    pluralName: 'ltb-st-module-ecommerce-cron-runs';
    singularName: 'ltb-st-module-ecommerce-cron-run';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    failures: Schema.Attribute.JSON;
    finishedAt: Schema.Attribute.DateTime;
    job: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-cron-run'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    results: Schema.Attribute.JSON;
    startedAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    status: Schema.Attribute.Enumeration<
      ['RUNNING', 'SUCCESS', 'FAILED', 'TIMEOUT', 'INTERRUPTED']
    > &
      Schema.Attribute.DefaultTo<'RUNNING'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomer
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_customers';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Customer';
    displayName: 'Littlebox Strapi Suite - E-commerce Customer';
    pluralName: 'ltb-st-module-ecommerce-customers';
    singularName: 'ltb-st-module-ecommerce-customer';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    accountType: Schema.Attribute.Enumeration<['GUEST', 'REGISTERED']> &
      Schema.Attribute.DefaultTo<'GUEST'>;
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    blockedAt: Schema.Attribute.DateTime;
    blockedById: Schema.Attribute.Integer;
    blockedNote: Schema.Attribute.Text;
    cart: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.String & Schema.Attribute.Required;
    emailNormalized: Schema.Attribute.String & Schema.Attribute.Required;
    emailVerified: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    emailVerifiedAt: Schema.Attribute.DateTime;
    firstName: Schema.Attribute.String & Schema.Attribute.Required;
    lastName: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    > &
      Schema.Attribute.Private;
    orders: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    passwordChangedAt: Schema.Attribute.DateTime;
    passwordHash: Schema.Attribute.String & Schema.Attribute.Private;
    passwordPepperVersion: Schema.Attribute.Integer & Schema.Attribute.Private;
    pendingEmail: Schema.Attribute.String;
    pendingEmailNormalized: Schema.Attribute.String;
    phone: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerEvent
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_customer_events';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Customer Event';
    displayName: 'Littlebox Strapi Suite - E-commerce Customer Event';
    pluralName: 'ltb-st-module-ecommerce-customer-events';
    singularName: 'ltb-st-module-ecommerce-customer-event';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actorId: Schema.Attribute.Integer;
    actorName: Schema.Attribute.String;
    actorType: Schema.Attribute.Enumeration<
      ['CUSTOMER', 'ANONYMOUS', 'ADMIN', 'SYSTEM']
    > &
      Schema.Attribute.DefaultTo<'CUSTOMER'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customerId: Schema.Attribute.Integer & Schema.Attribute.Required;
    details: Schema.Attribute.JSON;
    ip: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-event'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    searchText: Schema.Attribute.Text;
    type: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userAgent: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerSession
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_customer_sessions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Customer Session';
    displayName: 'Littlebox Strapi Suite - E-commerce Customer Session';
    pluralName: 'ltb-st-module-ecommerce-customer-sessions';
    singularName: 'ltb-st-module-ecommerce-customer-session';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    >;
    expiresAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    ipPrefix: Schema.Attribute.String;
    lastUsedAt: Schema.Attribute.DateTime;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-session'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    revokedAt: Schema.Attribute.DateTime;
    revokeReason: Schema.Attribute.Enumeration<
      [
        'LOGOUT',
        'REVOKED_BY_CUSTOMER',
        'PASSWORD_CHANGED',
        'EMAIL_CHANGED',
        'BLOCKED',
        'ADMIN_PASSWORD',
        'PASSWORD_RESET',
      ]
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    userAgent: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerToken
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_customer_tokens';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Customer Token';
    displayName: 'Littlebox Strapi Suite - E-commerce Customer Token';
    pluralName: 'ltb-st-module-ecommerce-customer-tokens';
    singularName: 'ltb-st-module-ecommerce-customer-token';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    >;
    email: Schema.Attribute.String;
    expiresAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-token'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    purpose: Schema.Attribute.Enumeration<
      ['VERIFY_EMAIL', 'RESET_PASSWORD', 'CHANGE_EMAIL']
    >;
    tokenHash: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    usedAt: Schema.Attribute.DateTime;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceEmailTemplate
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_email_templates';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Email Template';
    displayName: 'Littlebox Strapi Suite - Ecommerce Email Template';
    pluralName: 'ltb-st-module-ecommerce-email-templates';
    singularName: 'ltb-st-module-ecommerce-email-template';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    editorId: Schema.Attribute.String;
    html: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-email-template'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    subject: Schema.Attribute.Text;
    type: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    version: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1>;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceEmailTemplateVersion
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_email_template_versions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Email Template Version';
    displayName: 'Littlebox Strapi Suite - Ecommerce Email Template Version';
    pluralName: 'ltb-st-module-ecommerce-email-template-versions';
    singularName: 'ltb-st-module-ecommerce-email-template-version';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    authorId: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    html: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-email-template-version'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    subject: Schema.Attribute.Text;
    type: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    version: Schema.Attribute.Integer;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceImage
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_images';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Image';
    displayName: 'Littlebox Strapi Suite - E-commerce Image';
    pluralName: 'ltb-st-module-ecommerce-images';
    singularName: 'ltb-st-module-ecommerce-image';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    cover: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    hash: Schema.Attribute.String & Schema.Attribute.Unique;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-image'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String;
    name: Schema.Attribute.String;
    position: Schema.Attribute.Integer;
    product: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    provider: Schema.Attribute.String;
    providerMetadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    sizeBytes: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
    variant: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceIntegration
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_integrations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Integration';
    displayName: 'Littlebox Strapi Suite - Ecommerce Integration';
    pluralName: 'ltb-st-module-ecommerce-integrations';
    singularName: 'ltb-st-module-ecommerce-integration';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    category: Schema.Attribute.Enumeration<
      ['payment', 'billing', 'carrier', 'email']
    > &
      Schema.Attribute.Required;
    config: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    editorId: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-integration'
    > &
      Schema.Attribute.Private;
    providerId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    secrets: Schema.Attribute.JSON;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceInvoice
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_invoices';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Invoice';
    displayName: 'Littlebox Strapi Suite - E-commerce Invoice';
    pluralName: 'ltb-st-module-ecommerce-invoices';
    singularName: 'ltb-st-module-ecommerce-invoice';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    creditedInvoice: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice'
    >;
    customerData: Schema.Attribute.JSON;
    documentType: Schema.Attribute.String;
    error: Schema.Attribute.Text;
    externalId: Schema.Attribute.String;
    idempotencyKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    issuedAt: Schema.Attribute.DateTime;
    kind: Schema.Attribute.Enumeration<['INVOICE', 'CREDIT_NOTE']>;
    lines: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice'
    > &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON;
    number: Schema.Attribute.String;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    ourReference: Schema.Attribute.String;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    series: Schema.Attribute.String;
    status: Schema.Attribute.Enumeration<
      ['PENDING', 'ISSUED', 'FAILED', 'UNCERTAIN']
    > &
      Schema.Attribute.DefaultTo<'PENDING'>;
    total: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceInvoiceAllocation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_invoice_allocations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Invoice Allocation';
    displayName: 'Littlebox Strapi Suite - E-commerce Invoice Allocation';
    pluralName: 'ltb-st-module-ecommerce-invoice-allocations';
    singularName: 'ltb-st-module-ecommerce-invoice-allocation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    amount: Schema.Attribute.Integer;
    coverage: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    invoice: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice-allocation'
    > &
      Schema.Attribute.Private;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    payment: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    >;
    publishedAt: Schema.Attribute.DateTime;
    uniqueKey: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceManualShippingMethod
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_manual_shipping_methods';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Manual Shipping Method';
    displayName: 'Littlebox Strapi Suite - Ecommerce Manual Shipping Method';
    pluralName: 'ltb-st-module-ecommerce-manual-shipping-methods';
    singularName: 'ltb-st-module-ecommerce-manual-shipping-method';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-manual-shipping-method'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.JSON & Schema.Attribute.Required;
    position: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    rates: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    tax: Schema.Attribute.Decimal &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      > &
      Schema.Attribute.DefaultTo<23>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceNotification
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_notifications';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Notification';
    displayName: 'Littlebox Strapi Suite - E-commerce Notification';
    pluralName: 'ltb-st-module-ecommerce-notifications';
    singularName: 'ltb-st-module-ecommerce-notification';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    attempts: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    error: Schema.Attribute.Text;
    eventId: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-notification'
    > &
      Schema.Attribute.Private;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    payload: Schema.Attribute.JSON;
    providerMessageId: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    recipient: Schema.Attribute.String;
    sentAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<['SENT', 'FAILED', 'SKIPPED']>;
    type: Schema.Attribute.String;
    uniqueKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrder
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_orders';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Order';
    displayName: 'Littlebox Strapi Suite - E-commerce Order';
    pluralName: 'ltb-st-module-ecommerce-orders';
    singularName: 'ltb-st-module-ecommerce-order';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    archivedAt: Schema.Attribute.DateTime;
    billingAddress: Schema.Attribute.JSON;
    cancelledAt: Schema.Attribute.DateTime;
    checkoutSession: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-checkout-session'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    currency: Schema.Attribute.String & Schema.Attribute.DefaultTo<'EUR'>;
    customer: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    >;
    customerSnapshot: Schema.Attribute.JSON;
    fulfillmentStatus: Schema.Attribute.Enumeration<
      ['UNFULFILLED', 'PARTIALLY_FULFILLED', 'FULFILLED']
    > &
      Schema.Attribute.DefaultTo<'UNFULFILLED'>;
    history: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-history'
    >;
    idempotencyKey: Schema.Attribute.String & Schema.Attribute.Unique;
    itemsOriginal: Schema.Attribute.Integer;
    lines: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-line'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    > &
      Schema.Attribute.Private;
    manualDiscounts: Schema.Attribute.JSON;
    notes: Schema.Attribute.Text;
    orderDiscount: Schema.Attribute.Integer;
    orderStatus: Schema.Attribute.Enumeration<
      ['OPEN', 'ARCHIVED', 'CANCELLED']
    > &
      Schema.Attribute.DefaultTo<'OPEN'>;
    payments: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    >;
    paymentStatus: Schema.Attribute.Enumeration<
      [
        'PENDING',
        'PARTIALLY_PAID',
        'PAID',
        'PARTIALLY_REFUNDED',
        'REFUNDED',
        'REFUND_DUE',
      ]
    > &
      Schema.Attribute.DefaultTo<'PENDING'>;
    pickupPoint: Schema.Attribute.JSON;
    productDiscount: Schema.Attribute.Integer;
    promotions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    publicId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    reference: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    reviewFlags: Schema.Attribute.JSON;
    shippingAddress: Schema.Attribute.JSON;
    shippingDiscount: Schema.Attribute.Integer;
    shippingLines: Schema.Attribute.JSON;
    shippingMethod: Schema.Attribute.JSON;
    shippingOriginal: Schema.Attribute.Integer;
    shippingTax: Schema.Attribute.Decimal;
    shippingTotal: Schema.Attribute.Integer;
    source: Schema.Attribute.Enumeration<['admin', 'storefront']>;
    subtotal: Schema.Attribute.Integer;
    total: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderHistory
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_order_historys';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Order History';
    displayName: 'Littlebox Strapi Suite - E-commerce Order History';
    pluralName: 'ltb-st-module-ecommerce-order-historys';
    singularName: 'ltb-st-module-ecommerce-order-history';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-history'
    > &
      Schema.Attribute.Private;
    newValue: Schema.Attribute.JSON;
    operationId: Schema.Attribute.String;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    previousValue: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Required;
    uniqueKey: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderLine
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_order_lines';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Order Line';
    displayName: 'Littlebox Strapi Suite - E-commerce Order Line';
    pluralName: 'ltb-st-module-ecommerce-order-lines';
    singularName: 'ltb-st-module-ecommerce-order-line';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    imageUrl: Schema.Attribute.String;
    isGift: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-line'
    > &
      Schema.Attribute.Private;
    manualDiscountPercent: Schema.Attribute.Decimal;
    name: Schema.Attribute.String;
    option: Schema.Attribute.String;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    position: Schema.Attribute.Integer;
    productId: Schema.Attribute.Integer;
    promotionRefs: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    publishedAt: Schema.Attribute.DateTime;
    quantity: Schema.Attribute.Integer & Schema.Attribute.Required;
    returnedQuantity: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    sku: Schema.Attribute.String;
    tax: Schema.Attribute.Decimal;
    unitDiscount: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    unitPrice: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variant: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
    variantId: Schema.Attribute.Integer;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderReturn
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_order_returns';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Order Return';
    displayName: 'Littlebox Strapi Suite - E-commerce Order Return';
    pluralName: 'ltb-st-module-ecommerce-order-returns';
    singularName: 'ltb-st-module-ecommerce-order-return';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    discountShare: Schema.Attribute.Integer;
    grossValue: Schema.Attribute.Integer;
    idempotencyKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    items: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-return'
    > &
      Schema.Attribute.Private;
    notes: Schema.Attribute.Text;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    publishedAt: Schema.Attribute.DateTime;
    reason: Schema.Attribute.String;
    refundableValue: Schema.Attribute.Integer;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommercePayment
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_payments';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Payment';
    displayName: 'Littlebox Strapi Suite - E-commerce Payment';
    pluralName: 'ltb-st-module-ecommerce-payments';
    singularName: 'ltb-st-module-ecommerce-payment';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    amount: Schema.Attribute.Integer & Schema.Attribute.Required;
    completedAt: Schema.Attribute.DateTime;
    coverage: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    currency: Schema.Attribute.String;
    externalId: Schema.Attribute.String;
    idempotencyKey: Schema.Attribute.String & Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    > &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON;
    method: Schema.Attribute.Enumeration<['STRIPE', 'MANUAL', 'STORE_CREDIT']>;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    publishedAt: Schema.Attribute.DateTime;
    reference: Schema.Attribute.String;
    status: Schema.Attribute.Enumeration<
      ['PENDING', 'COMPLETED', 'CANCELLED', 'FAILED']
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommercePaymentMethodSuggestion
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_payment_method_suggestions';
  info: {
    description: 'Manual payment method texts already written, suggested in Add payment';
    displayName: 'Littlebox Strapi Suite - E-commerce Payment Method Suggestion';
    pluralName: 'ltb-st-module-ecommerce-payment-method-suggestions';
    singularName: 'ltb-st-module-ecommerce-payment-method-suggestion';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    hidden: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment-method-suggestion'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProduct
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_products';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product';
    displayName: 'Littlebox Strapi Suite - E-commerce Product';
    pluralName: 'ltb-st-module-ecommerce-products';
    singularName: 'ltb-st-module-ecommerce-product';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    category: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category'
    >;
    collectionMembers: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-product'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    images: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-image'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    > &
      Schema.Attribute.Private;
    options: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option'
    >;
    publishedAt: Schema.Attribute.DateTime;
    tags: Schema.Attribute.Relation<
      'manyToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag'
    >;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variants: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductCategory
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_categories';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Category';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Category';
    pluralName: 'ltb-st-module-ecommerce-product-categories';
    singularName: 'ltb-st-module-ecommerce-product-category';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    children: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category'
    > &
      Schema.Attribute.Private;
    parent: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category'
    >;
    position: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    products: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductCategoryTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_category_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Category Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Category Translation';
    pluralName: 'ltb-st-module-ecommerce-product-category-translations';
    singularName: 'ltb-st-module-ecommerce-product-category-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    category: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category'
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category-translation'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    seoDescription: Schema.Attribute.String;
    seoTitle: Schema.Attribute.String;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOption
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_options';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Option';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Option';
    pluralName: 'ltb-st-module-ecommerce-product-options';
    singularName: 'ltb-st-module-ecommerce-product-option';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option'
    > &
      Schema.Attribute.Private;
    position: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    product: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    values: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value'
    >;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_option_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Option Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Option Translation';
    pluralName: 'ltb-st-module-ecommerce-product-option-translations';
    singularName: 'ltb-st-module-ecommerce-product-option-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-translation'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    option: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option'
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionValue
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_option_values';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Option Value';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Option Value';
    pluralName: 'ltb-st-module-ecommerce-product-option-values';
    singularName: 'ltb-st-module-ecommerce-product-option-value';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value'
    > &
      Schema.Attribute.Private;
    option: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option'
    >;
    position: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variants: Schema.Attribute.Relation<
      'manyToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionValueTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_option_value_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Option Value Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Option Value Translation';
    pluralName: 'ltb-st-module-ecommerce-product-option-value-translations';
    singularName: 'ltb-st-module-ecommerce-product-option-value-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value-translation'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    value: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value'
    >;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTag
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_tags';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Tag';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Tag';
    pluralName: 'ltb-st-module-ecommerce-product-tags';
    singularName: 'ltb-st-module-ecommerce-product-tag';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag'
    > &
      Schema.Attribute.Private;
    products: Schema.Attribute.Relation<
      'manyToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTagTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_tag_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Tag Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Tag Translation';
    pluralName: 'ltb-st-module-ecommerce-product-tag-translations';
    singularName: 'ltb-st-module-ecommerce-product-tag-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag-translation'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    tag: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_product_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Product Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Product Translation';
    pluralName: 'ltb-st-module-ecommerce-product-translations';
    singularName: 'ltb-st-module-ecommerce-product-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-translation'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    product: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    shortDescription: Schema.Attribute.Text;
    slug: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotion
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_promotions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Promotion';
    displayName: 'Littlebox Strapi Suite - E-commerce Promotion';
    pluralName: 'ltb-st-module-ecommerce-promotions';
    singularName: 'ltb-st-module-ecommerce-promotion';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    actor: Schema.Attribute.String;
    benefits: Schema.Attribute.JSON;
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    conditions: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    displayName: Schema.Attribute.JSON;
    eligibility: Schema.Attribute.JSON;
    endsAt: Schema.Attribute.DateTime;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion'
    > &
      Schema.Attribute.Private;
    method: Schema.Attribute.Enumeration<['AUTOMATIC', 'CODE']> &
      Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    perCustomerLimit: Schema.Attribute.Integer;
    perOrderLimit: Schema.Attribute.Integer;
    priority: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    publishedAt: Schema.Attribute.DateTime;
    redemptions: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    stacking: Schema.Attribute.JSON;
    startsAt: Schema.Attribute.DateTime & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    usageLimit: Schema.Attribute.Integer;
    version: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<1>;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotionCustomerUsage
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_promotion_customer_usages';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Promotion Customer Usage';
    displayName: 'Littlebox Strapi Suite - E-commerce Promotion Customer Usage';
    pluralName: 'ltb-st-module-ecommerce-promotion-customer-usages';
    singularName: 'ltb-st-module-ecommerce-promotion-customer-usage';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    emailNormalized: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion-customer-usage'
    > &
      Schema.Attribute.Private;
    promotion: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion'
    >;
    publishedAt: Schema.Attribute.DateTime;
    uniqueKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    uses: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotionRedemption
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_promotion_redemptions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Promotion Redemption';
    displayName: 'Littlebox Strapi Suite - E-commerce Promotion Redemption';
    pluralName: 'ltb-st-module-ecommerce-promotion-redemptions';
    singularName: 'ltb-st-module-ecommerce-promotion-redemption';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    amount: Schema.Attribute.Integer;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    customer: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    >;
    emailNormalized: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion-redemption'
    > &
      Schema.Attribute.Private;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    promotion: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion'
    >;
    promotionCode: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<['RESERVED', 'RELEASED']> &
      Schema.Attribute.DefaultTo<'RESERVED'>;
    uniqueKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceRefund
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_refunds';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Refund';
    displayName: 'Littlebox Strapi Suite - E-commerce Refund';
    pluralName: 'ltb-st-module-ecommerce-refunds';
    singularName: 'ltb-st-module-ecommerce-refund';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    amount: Schema.Attribute.Integer & Schema.Attribute.Required;
    completedAt: Schema.Attribute.DateTime;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    currency: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    externalId: Schema.Attribute.String;
    idempotencyKey: Schema.Attribute.String & Schema.Attribute.Unique;
    kind: Schema.Attribute.Enumeration<['MONEY', 'STORE_CREDIT']>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-refund'
    > &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON;
    method: Schema.Attribute.Enumeration<
      ['MANUAL_TRANSFER', 'STORE_CREDIT', 'STRIPE']
    >;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    payment: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    >;
    publishedAt: Schema.Attribute.DateTime;
    reason: Schema.Attribute.String;
    reference: Schema.Attribute.String;
    scope: Schema.Attribute.Enumeration<['EXCESS', 'INVOICED']> &
      Schema.Attribute.DefaultTo<'EXCESS'>;
    status: Schema.Attribute.Enumeration<
      ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED', 'CANCELLED']
    > &
      Schema.Attribute.DefaultTo<'PENDING'>;
    storeCredit: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceShipment
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_shipments';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Shipment';
    displayName: 'Littlebox Strapi Suite - E-commerce Shipment';
    pluralName: 'ltb-st-module-ecommerce-shipments';
    singularName: 'ltb-st-module-ecommerce-shipment';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    cancelledAt: Schema.Attribute.DateTime;
    carrierName: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    deliveredAt: Schema.Attribute.DateTime;
    deliverySource: Schema.Attribute.Enumeration<['MANUAL', 'CARRIER']>;
    deliveryStatus: Schema.Attribute.Enumeration<
      ['IN_TRANSIT', 'DELIVERED', 'EXCEPTION']
    > &
      Schema.Attribute.DefaultTo<'IN_TRANSIT'>;
    error: Schema.Attribute.Text;
    externalId: Schema.Attribute.String;
    idempotencyKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    items: Schema.Attribute.JSON;
    labelAvailable: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    labelRef: Schema.Attribute.Text & Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-shipment'
    > &
      Schema.Attribute.Private;
    metadata: Schema.Attribute.JSON;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    providerId: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    serviceId: Schema.Attribute.String;
    shippedAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ['PENDING', 'ACTIVE', 'FAILED', 'CANCELLED']
    > &
      Schema.Attribute.DefaultTo<'PENDING'>;
    trackingCode: Schema.Attribute.String;
    trackingUrl: Schema.Attribute.Text;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceShipmentEvent
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_shipment_events';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Shipment Event';
    displayName: 'Littlebox Strapi Suite - E-commerce Shipment Event';
    pluralName: 'ltb-st-module-ecommerce-shipment-events';
    singularName: 'ltb-st-module-ecommerce-shipment-event';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    code: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-shipment-event'
    > &
      Schema.Attribute.Private;
    occurredAt: Schema.Attribute.DateTime;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    publishedAt: Schema.Attribute.DateTime;
    shipment: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-shipment'
    >;
    source: Schema.Attribute.Enumeration<['ADMIN', 'CARRIER', 'SYSTEM']>;
    type: Schema.Attribute.Enumeration<
      ['CREATED', 'TRACKING', 'DELIVERED', 'TRACKING_UPDATED', 'CANCELLED']
    >;
    uniqueKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceStockMovement
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_stock_movements';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Stock Movement';
    displayName: 'Littlebox Strapi Suite - E-commerce Stock Movement';
    pluralName: 'ltb-st-module-ecommerce-stock-movements';
    singularName: 'ltb-st-module-ecommerce-stock-movement';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-stock-movement'
    > &
      Schema.Attribute.Private;
    operationKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    publishedAt: Schema.Attribute.DateTime;
    quantity: Schema.Attribute.Integer;
    reason: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<
      [
        'ORDER_DEDUCT',
        'ORDER_RESTOCK',
        'CANCEL_RESTOCK',
        'RETURN_RESTOCK',
        'RETURN_NO_RESTOCK',
        'MANUAL_ADJUST',
      ]
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variant: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
    variantId: Schema.Attribute.Integer;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreCredit
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_store_credits';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Store Credit';
    displayName: 'Littlebox Strapi Suite - E-commerce Store Credit';
    pluralName: 'ltb-st-module-ecommerce-store-credits';
    singularName: 'ltb-st-module-ecommerce-store-credit';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    balance: Schema.Attribute.Integer;
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    conditions: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    currency: Schema.Attribute.String;
    customer: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer'
    >;
    emailNormalized: Schema.Attribute.String;
    expiresAt: Schema.Attribute.DateTime;
    initialAmount: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sourceOrder: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    sourceRefund: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-refund'
    >;
    status: Schema.Attribute.Enumeration<['ACTIVE', 'VOID']> &
      Schema.Attribute.DefaultTo<'ACTIVE'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreCreditMovement
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_store_credit_movements';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Store Credit Movement';
    displayName: 'Littlebox Strapi Suite - E-commerce Store Credit Movement';
    pluralName: 'ltb-st-module-ecommerce-store-credit-movements';
    singularName: 'ltb-st-module-ecommerce-store-credit-movement';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    actor: Schema.Attribute.String;
    amount: Schema.Attribute.Integer;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit-movement'
    > &
      Schema.Attribute.Private;
    operationKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    payment: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    >;
    publishedAt: Schema.Attribute.DateTime;
    refund: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-refund'
    >;
    storeCredit: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit'
    >;
    type: Schema.Attribute.Enumeration<
      ['ISSUE', 'CONSUME', 'RESTORE', 'ADJUST']
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreSetting
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_store_settings';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Ecommerce Store Setting';
    displayName: 'Littlebox Strapi Suite - Ecommerce Store Setting';
    pluralName: 'ltb-st-module-ecommerce-store-settings';
    singularName: 'ltb-st-module-ecommerce-store-setting';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-setting'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    value: Schema.Attribute.JSON;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceStripeSession
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_stripe_sessions';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Stripe Session';
    displayName: 'Littlebox Strapi Suite - E-commerce Stripe Session';
    pluralName: 'ltb-st-module-ecommerce-stripe-sessions';
    singularName: 'ltb-st-module-ecommerce-stripe-session';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    amount: Schema.Attribute.Integer;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-stripe-session'
    > &
      Schema.Attribute.Private;
    order: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order'
    >;
    payment: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment'
    >;
    paymentIntentId: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    purpose: Schema.Attribute.Enumeration<['CHECKOUT', 'SUPPLEMENTARY']>;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    status: Schema.Attribute.Enumeration<['OPEN', 'COMPLETE', 'EXPIRED']> &
      Schema.Attribute.DefaultTo<'OPEN'>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceVariant
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_variants';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Variant';
    displayName: 'Littlebox Strapi Suite - E-commerce Variant';
    pluralName: 'ltb-st-module-ecommerce-variants';
    singularName: 'ltb-st-module-ecommerce-variant';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    active: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    compareAtPrice: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    depth: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<0>;
    height: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<0>;
    images: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-image'
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    > &
      Schema.Attribute.Private;
    optionValues: Schema.Attribute.Relation<
      'manyToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value'
    >;
    position: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    price: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    product: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product'
    >;
    publishedAt: Schema.Attribute.DateTime;
    sku: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    stock: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<0>;
    tax: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      >;
    translations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant-translation'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    weight: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<0>;
    width: Schema.Attribute.Decimal & Schema.Attribute.DefaultTo<0>;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceVariantTranslation
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_variant_translations';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Variant Translation';
    displayName: 'Littlebox Strapi Suite - E-commerce Variant Translation';
    pluralName: 'ltb-st-module-ecommerce-variant-translations';
    singularName: 'ltb-st-module-ecommerce-variant-translation';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant-translation'
    > &
      Schema.Attribute.Private;
    option: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    variant: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant'
    >;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleEcommerceWebhookEvent
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_ecommerce_webhook_events';
  info: {
    description: 'Model for managing Littlebox Strapi Suite E-commerce Webhook Event';
    displayName: 'Littlebox Strapi Suite - E-commerce Webhook Event';
    pluralName: 'ltb-st-module-ecommerce-webhook-events';
    singularName: 'ltb-st-module-ecommerce-webhook-event';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    error: Schema.Attribute.Text;
    eventId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-webhook-event'
    > &
      Schema.Attribute.Private;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<['PROCESSED', 'IGNORED', 'FAILED']>;
    type: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleImageFieldFile
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_image_field_files';
  info: {
    description: 'Media Library files created by the Littlebox image field (only these are ever cleaned up)';
    displayName: 'Littlebox Strapi Suite - Image Field File';
    pluralName: 'ltb-st-module-image-field-files';
    singularName: 'ltb-st-module-image-field-file';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    fileId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-image-field-file'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleMenuChildrenItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_menu_children_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Menu Children';
    displayName: 'Littlebox Strapi Suite - Menu Children';
    pluralName: 'ltb-st-module-menu-children-items';
    singularName: 'ltb-st-module-menu-children-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    contentId: Schema.Attribute.String;
    contentModel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-menu-children-item'
    > &
      Schema.Attribute.Private;
    menuId: Schema.Attribute.String;
    metadata: Schema.Attribute.JSON;
    order: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    parentId: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    target: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleMenuItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_menu_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Menu';
    displayName: 'Littlebox Strapi Suite - Menu';
    pluralName: 'ltb-st-module-menu-items';
    singularName: 'ltb-st-module-menu-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-menu-item'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    uid: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleParameterItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_parameter_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Parameter';
    displayName: 'Littlebox Strapi Suite - Parameter';
    pluralName: 'ltb-st-module-parameter-items';
    singularName: 'ltb-st-module-parameter-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-parameter-item'
    > &
      Schema.Attribute.Private;
    private: Schema.Attribute.Boolean;
    publishedAt: Schema.Attribute.DateTime;
    uid: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    value: Schema.Attribute.String;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleSlugItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_slug_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Slug';
    displayName: 'Littlebox Strapi Suite - Slug';
    pluralName: 'ltb-st-module-slug-items';
    singularName: 'ltb-st-module-slug-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    contentId: Schema.Attribute.String;
    contentModel: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-slug-item'
    > &
      Schema.Attribute.Private;
    parentContentId: Schema.Attribute.String;
    parentContentModel: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.String;
    state: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleTemplateItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_template_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Template';
    displayName: 'Littlebox Strapi Suite - Template';
    pluralName: 'ltb-st-module-template-items';
    singularName: 'ltb-st-module-template-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-template-item'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    uid: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginLittleboxStrapiSuiteLtbStModuleTranslationItem
  extends Struct.CollectionTypeSchema {
  collectionName: 'ltb_st_module_translation_items';
  info: {
    description: 'Model for managing Littlebox Strapi Suite Translation';
    displayName: 'Littlebox Strapi Suite - Translation';
    pluralName: 'ltb-st-module-translation-items';
    singularName: 'ltb-st-module-translation-item';
  };
  options: {
    comment: '';
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
    i18n: {
      localized: true;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::littlebox-strapi-suite.ltb-st-module-translation-item'
    >;
    publishedAt: Schema.Attribute.DateTime;
    translation: Schema.Attribute.String;
    uid: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows';
  info: {
    description: '';
    displayName: 'Workflow';
    name: 'Workflow';
    pluralName: 'workflows';
    singularName: 'workflow';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'[]'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      'oneToOne',
      'plugin::review-workflows.workflow-stage'
    >;
    stages: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: 'strapi_workflows_stages';
  info: {
    description: '';
    displayName: 'Stages';
    name: 'Workflow Stage';
    pluralName: 'workflow-stages';
    singularName: 'workflow-stage';
  };
  options: {
    draftAndPublish: false;
    version: '1.1.0';
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<'#4945FF'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::review-workflows.workflow-stage'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<'manyToMany', 'admin::permission'>;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::review-workflows.workflow'
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: 'files';
  info: {
    description: '';
    displayName: 'File';
    pluralName: 'files';
    singularName: 'file';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    focalPoint: Schema.Attribute.JSON;
    folder: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.file'
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<'morphToMany'>;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: 'upload_folders';
  info: {
    displayName: 'Folder';
    pluralName: 'folders';
    singularName: 'folder';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.folder'>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<'oneToMany', 'plugin::upload.file'>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::upload.folder'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<'manyToOne', 'plugin::upload.folder'>;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_permissions';
  info: {
    description: '';
    displayName: 'Permission';
    name: 'permission';
    pluralName: 'permissions';
    singularName: 'permission';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_roles';
  info: {
    description: '';
    displayName: 'Role';
    name: 'role';
    pluralName: 'roles';
    singularName: 'role';
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    'content-manager': {
      visible: false;
    };
    'content-type-builder': {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.role'
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.permission'
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: 'up_users';
  info: {
    description: '';
    displayName: 'User';
    name: 'user';
    pluralName: 'users';
    singularName: 'user';
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      'oneToMany',
      'plugin::users-permissions.user'
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      'manyToOne',
      'plugin::users-permissions.role'
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<'oneToOne', 'admin::user'> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ContentTypeSchemas {
      'admin::api-token': AdminApiToken;
      'admin::api-token-permission': AdminApiTokenPermission;
      'admin::audit-log': AdminAuditLog;
      'admin::permission': AdminPermission;
      'admin::role': AdminRole;
      'admin::session': AdminSession;
      'admin::transfer-token': AdminTransferToken;
      'admin::transfer-token-permission': AdminTransferTokenPermission;
      'admin::user': AdminUser;
      'api::page.page': ApiPagePage;
      'plugin::content-releases.release': PluginContentReleasesRelease;
      'plugin::content-releases.release-action': PluginContentReleasesReleaseAction;
      'plugin::i18n.locale': PluginI18NLocale;
      'plugin::littlebox-strapi-suite.ltb-st-app-setting': PluginLittleboxStrapiSuiteLtbStAppSetting;
      'plugin::littlebox-strapi-suite.ltb-st-module-attribute-item': PluginLittleboxStrapiSuiteLtbStModuleAttributeItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-duplicate-run': PluginLittleboxStrapiSuiteLtbStModuleDuplicateRun;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-audit-log': PluginLittleboxStrapiSuiteLtbStModuleEcommerceAuditLog;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-checkout-session': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCheckoutSession;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollection;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-product': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollectionProduct;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-collection-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCollectionTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-cron-run': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCronRun;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomer;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-event': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerEvent;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-session': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerSession;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-customer-token': PluginLittleboxStrapiSuiteLtbStModuleEcommerceCustomerToken;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-email-template': PluginLittleboxStrapiSuiteLtbStModuleEcommerceEmailTemplate;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-email-template-version': PluginLittleboxStrapiSuiteLtbStModuleEcommerceEmailTemplateVersion;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-image': PluginLittleboxStrapiSuiteLtbStModuleEcommerceImage;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-integration': PluginLittleboxStrapiSuiteLtbStModuleEcommerceIntegration;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice': PluginLittleboxStrapiSuiteLtbStModuleEcommerceInvoice;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-invoice-allocation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceInvoiceAllocation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-manual-shipping-method': PluginLittleboxStrapiSuiteLtbStModuleEcommerceManualShippingMethod;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-notification': PluginLittleboxStrapiSuiteLtbStModuleEcommerceNotification;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order': PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrder;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-history': PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderHistory;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-line': PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderLine;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-order-return': PluginLittleboxStrapiSuiteLtbStModuleEcommerceOrderReturn;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment': PluginLittleboxStrapiSuiteLtbStModuleEcommercePayment;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-payment-method-suggestion': PluginLittleboxStrapiSuiteLtbStModuleEcommercePaymentMethodSuggestion;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProduct;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductCategory;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-category-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductCategoryTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOption;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionValue;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-option-value-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductOptionValueTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTag;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-tag-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTagTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-product-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceProductTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion': PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotion;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion-customer-usage': PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotionCustomerUsage;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-promotion-redemption': PluginLittleboxStrapiSuiteLtbStModuleEcommercePromotionRedemption;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-refund': PluginLittleboxStrapiSuiteLtbStModuleEcommerceRefund;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-shipment': PluginLittleboxStrapiSuiteLtbStModuleEcommerceShipment;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-shipment-event': PluginLittleboxStrapiSuiteLtbStModuleEcommerceShipmentEvent;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-stock-movement': PluginLittleboxStrapiSuiteLtbStModuleEcommerceStockMovement;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit': PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreCredit;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-credit-movement': PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreCreditMovement;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-store-setting': PluginLittleboxStrapiSuiteLtbStModuleEcommerceStoreSetting;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-stripe-session': PluginLittleboxStrapiSuiteLtbStModuleEcommerceStripeSession;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant': PluginLittleboxStrapiSuiteLtbStModuleEcommerceVariant;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-variant-translation': PluginLittleboxStrapiSuiteLtbStModuleEcommerceVariantTranslation;
      'plugin::littlebox-strapi-suite.ltb-st-module-ecommerce-webhook-event': PluginLittleboxStrapiSuiteLtbStModuleEcommerceWebhookEvent;
      'plugin::littlebox-strapi-suite.ltb-st-module-image-field-file': PluginLittleboxStrapiSuiteLtbStModuleImageFieldFile;
      'plugin::littlebox-strapi-suite.ltb-st-module-menu-children-item': PluginLittleboxStrapiSuiteLtbStModuleMenuChildrenItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-menu-item': PluginLittleboxStrapiSuiteLtbStModuleMenuItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-parameter-item': PluginLittleboxStrapiSuiteLtbStModuleParameterItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-slug-item': PluginLittleboxStrapiSuiteLtbStModuleSlugItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-template-item': PluginLittleboxStrapiSuiteLtbStModuleTemplateItem;
      'plugin::littlebox-strapi-suite.ltb-st-module-translation-item': PluginLittleboxStrapiSuiteLtbStModuleTranslationItem;
      'plugin::review-workflows.workflow': PluginReviewWorkflowsWorkflow;
      'plugin::review-workflows.workflow-stage': PluginReviewWorkflowsWorkflowStage;
      'plugin::upload.file': PluginUploadFile;
      'plugin::upload.folder': PluginUploadFolder;
      'plugin::users-permissions.permission': PluginUsersPermissionsPermission;
      'plugin::users-permissions.role': PluginUsersPermissionsRole;
      'plugin::users-permissions.user': PluginUsersPermissionsUser;
    }
  }
}
